
import React from 'react';
import { ConnectionState, Persona, Language } from '../types';
import { PERSONAS, LOCALIZATION } from '../constants';
import { MicIcon, SquareIcon, LoaderIcon } from './Icons';

interface ControlPanelProps {
  connectionState: ConnectionState;
  startConversation: () => void;
  stopConversation: () => void;
  persona: Persona;
  setPersona: (persona: Persona) => void;
  language: Language;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  connectionState,
  startConversation,
  stopConversation,
  persona,
  setPersona,
  language
}) => {
  
  const isConnected = connectionState === 'connected';
  const isConnecting = connectionState === 'connecting';
  
  const handlePersonaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedPersona = PERSONAS.find(p => p.id === e.target.value);
    if (selectedPersona) {
      setPersona(selectedPersona);
    }
  };

  return (
    <div className="bg-gray-900/70 border-t border-gray-700 p-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <label htmlFor="persona-select" className="text-sm font-medium text-gray-300">
          {LOCALIZATION[language].persona}:
        </label>
        <select
          id="persona-select"
          value={persona.id}
          onChange={handlePersonaChange}
          disabled={isConnected || isConnecting}
          className="bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm disabled:opacity-50"
        >
          {PERSONAS.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>
      
      <button
        onClick={isConnected ? stopConversation : startConversation}
        disabled={isConnecting}
        className={`relative w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 ease-in-out shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50
          ${isConnecting ? 'bg-gray-500 cursor-not-allowed' : ''}
          ${isConnected ? 'bg-red-500 hover:bg-red-600 focus:ring-red-400' : 'bg-indigo-500 hover:bg-indigo-600 focus:ring-indigo-400'}
        `}
      >
        {isConnecting ? (
          <LoaderIcon className="w-8 h-8 animate-spin" />
        ) : isConnected ? (
          <SquareIcon className="w-7 h-7" />
        ) : (
          <MicIcon className="w-7 h-7" />
        )}
        {isConnected && <span className="absolute w-16 h-16 bg-red-500 rounded-full animate-ping opacity-50"></span>}
      </button>

      <div className="text-sm text-gray-400 h-5">
        {isConnecting ? LOCALIZATION[language].connecting : isConnected ? LOCALIZATION[language].listening : ''}
      </div>
    </div>
  );
};
