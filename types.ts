// FIX: Import React to resolve "Cannot find namespace 'React'" error.
import React from 'react';

export type Sender = 'user' | 'ai' | 'system';

export interface Message {
  sender: Sender;
  text: string;
  isFinal?: boolean;
}

export interface Persona {
  id: string;
  name: string;
  systemInstruction: string;
  icon: React.ComponentType<{ className?: string }>;
}

export type Language = 'en' | 'ar';

export type ConnectionState = 'disconnected' | 'connecting' | 'connected' | 'error';

export type Page = 'chat' | 'dashboard' | 'pricing';
