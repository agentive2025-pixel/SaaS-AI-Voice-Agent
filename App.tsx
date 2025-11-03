// REFACTOR: Inline Live API session management to follow Gemini API guidelines more closely, removing the abstraction from geminiService.
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob } from '@google/genai';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { ControlPanel } from './components/ControlPanel';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { Pricing } from './components/Pricing';
import { Message, Persona, Language, ConnectionState, Page } from './types';
import { PERSONAS, LOCALIZATION } from './constants';
import { decode, decodeAudioData } from './services/geminiService';

// --- Audio Encoding ---
function encode(bytes: Uint8Array): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): Blob {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}


const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('chat');
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [connectionState, setConnectionState] = useState<ConnectionState>('disconnected');
  const [persona, setPersona] = useState<Persona>(PERSONAS[0]);
  const [language, setLanguage] = useState<Language>('en');
  
  const liveSessionRef = useRef<LiveSession | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const microphoneStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  const currentInputTranscriptionRef = useRef('');
  const currentOutputTranscriptionRef = useRef('');
  const nextStartTimeRef = useRef(0);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleServerMessage = useCallback(async (message: LiveServerMessage) => {
    if (message.serverContent?.outputTranscription) {
      const text = message.serverContent.outputTranscription.text;
      currentOutputTranscriptionRef.current += text;
      setMessages(prev => {
        const lastMessage = prev[prev.length - 1];
        if (lastMessage && lastMessage.sender === 'ai') {
          return [...prev.slice(0, -1), { ...lastMessage, text: currentOutputTranscriptionRef.current }];
        }
        return [...prev, { sender: 'ai', text: currentOutputTranscriptionRef.current }];
      });
    }

    if (message.serverContent?.inputTranscription) {
      const text = message.serverContent.inputTranscription.text;
      currentInputTranscriptionRef.current += text;
       setMessages(prev => {
        const lastMessage = prev[prev.length - 1];
        if (lastMessage && lastMessage.sender === 'user' && !lastMessage.isFinal) {
          return [...prev.slice(0, -1), { ...lastMessage, text: currentInputTranscriptionRef.current }];
        }
        return [...prev, { sender: 'user', text: currentInputTranscriptionRef.current, isFinal: false }];
      });
    }

    if (message.serverContent?.turnComplete) {
      if (currentInputTranscriptionRef.current.trim()) {
        setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            const secondLastMessage = prev[prev.length - 2];
            
            // Finalize user message
            if(secondLastMessage && secondLastMessage.sender === 'user' && !secondLastMessage.isFinal) {
                 return [...prev.slice(0, -2), {...secondLastMessage, text: currentInputTranscriptionRef.current, isFinal: true}, lastMessage];
            } else if (lastMessage && lastMessage.sender === 'user' && !lastMessage.isFinal) {
                return [...prev.slice(0, -1), {...lastMessage, text: currentInputTranscriptionRef.current, isFinal: true}];
            }
            return prev;
        });
      }
      currentInputTranscriptionRef.current = '';
      currentOutputTranscriptionRef.current = '';
    }

    const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
    if (base64Audio && outputAudioContextRef.current) {
      nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
      const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current, 24000, 1);
      const source = outputAudioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(outputAudioContextRef.current.destination);
      source.addEventListener('ended', () => audioSourcesRef.current.delete(source));
      source.start(nextStartTimeRef.current);
      nextStartTimeRef.current += audioBuffer.duration;
      audioSourcesRef.current.add(source);
    }

    if (message.serverContent?.interrupted) {
      for (const source of audioSourcesRef.current.values()) {
        source.stop();
        audioSourcesRef.current.delete(source);
      }
      nextStartTimeRef.current = 0;
    }
  }, []);

  const handleSessionError = useCallback((e: ErrorEvent) => {
    console.error("Session error:", e);
    setConnectionState('error');
    setMessages(prev => [...prev, { sender: 'system', text: 'An error occurred. Please try again.' }]);
    stopConversation();
  }, []);

  const handleSessionClose = useCallback(() => {
    setConnectionState('disconnected');
  }, []);

  const startConversation = useCallback(async () => {
    if (connectionState !== 'disconnected') return;
    setConnectionState('connecting');

    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      setMessages([{ sender: 'system', text: LOCALIZATION[language].connecting }])

      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: async () => {
              setConnectionState('connected');
              setMessages([{ sender: 'system', text: LOCALIZATION[language].connected }])
              microphoneStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
              const source = inputAudioContextRef.current!.createMediaStreamSource(microphoneStreamRef.current);
              scriptProcessorRef.current = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
              
              scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
                const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                const pcmBlob = createBlob(inputData);
                sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
              };

              source.connect(scriptProcessorRef.current);
              scriptProcessorRef.current.connect(inputAudioContextRef.current!.destination);
          },
          onmessage: handleServerMessage,
          onerror: handleSessionError,
          onclose: handleSessionClose
        },
        config: {
            responseModalities: [Modality.AUDIO],
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            systemInstruction: persona.systemInstruction,
        },
      });
      
      const session = await sessionPromise;
      liveSessionRef.current = session;

    } catch (error) {
      console.error("Failed to start conversation:", error);
      setConnectionState('error');
      setMessages(prev => [...prev, { sender: 'system', text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` }]);
    }
  }, [connectionState, persona, language, handleServerMessage, handleSessionError, handleSessionClose]);

  const stopConversation = useCallback(() => {
    if (liveSessionRef.current) {
      liveSessionRef.current.close();
      liveSessionRef.current = null;
    }
    if (microphoneStreamRef.current) {
      microphoneStreamRef.current.getTracks().forEach(track => track.stop());
      microphoneStreamRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
      inputAudioContextRef.current.close();
    }
    if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
      outputAudioContextRef.current.close();
    }
    setConnectionState('disconnected');
    currentInputTranscriptionRef.current = '';
    currentOutputTranscriptionRef.current = '';
    setMessages(prev => [...prev, { sender: 'system', text: LOCALIZATION[language].disconnected }]);
  }, [language]);
  
  const handleLogin = () => setIsAuthenticated(true);
  
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} language={language} setLanguage={setLanguage} />;
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans transition-all duration-300">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <main className="flex-grow container mx-auto p-4 flex flex-col">
        {currentPage === 'chat' && (
          <div className="flex flex-col flex-grow bg-gray-800/50 rounded-2xl shadow-2xl overflow-hidden border border-gray-700 backdrop-blur-sm">
            <ChatWindow messages={messages} />
            <ControlPanel 
              connectionState={connectionState} 
              startConversation={startConversation} 
              stopConversation={stopConversation}
              persona={persona}
              setPersona={setPersona}
              language={language}
            />
          </div>
        )}
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'pricing' && <Pricing language={language}/>}
      </main>
    </div>
  );
};

export default App;
