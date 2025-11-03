
import React from 'react';
import { Message } from '../types';
import { UserIcon, BotIcon, AlertTriangleIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  const isAI = message.sender === 'ai';
  const isSystem = message.sender === 'system';

  const wrapperClasses = `flex items-start gap-3 max-w-xl ${
    isUser ? 'ltr:ml-auto rtl:mr-auto flex-row-reverse' : 'ltr:mr-auto rtl:ml-auto'
  }`;
  
  const bubbleClasses = `px-4 py-2.5 rounded-2xl ${
    isUser ? 'bg-indigo-500 text-white rounded-br-lg' : 'bg-gray-700 text-gray-200 rounded-bl-lg'
  }`;

  const iconClasses = 'w-8 h-8 rounded-full p-1.5 flex-shrink-0';

  const Icon = () => {
    if (isUser) return <div className={`${iconClasses} bg-gray-600 text-gray-300`}><UserIcon /></div>;
    if (isAI) return <div className={`${iconClasses} bg-indigo-500 text-white`}><BotIcon /></div>;
    return null;
  };
  
  if (isSystem) {
    return (
      <div className="flex justify-center items-center gap-2 text-sm text-gray-400 my-2">
        <AlertTriangleIcon className="w-4 h-4" />
        <span>{message.text}</span>
      </div>
    );
  }

  return (
    <div className={wrapperClasses}>
      <Icon />
      <div className={bubbleClasses}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};
