
import React from 'react';
import { Language } from '../types';
import { LOCALIZATION } from '../constants';
import { BotIcon, GlobeIcon } from './Icons';

interface LoginScreenProps {
  onLogin: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, language, setLanguage }) => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 ltr:right-4 rtl:left-4">
        <div className="relative">
          <GlobeIcon className="w-5 h-5 text-gray-400 absolute top-1/2 -translate-y-1/2 ltr:left-3 rtl:right-3 pointer-events-none" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-gray-800 border border-gray-700 rounded-full py-2 ltr:pl-10 rtl:pr-10 ltr:pr-4 rtl:pl-4 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-white"
            aria-label="Select language"
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
          </select>
        </div>
      </div>
      <div className="w-full max-w-md text-center">
        <div className="mx-auto bg-indigo-500 p-4 rounded-2xl inline-block mb-6">
          <BotIcon className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {LOCALIZATION[language].loginTitle}
        </h1>
        <p className="text-gray-400 mb-8">
          {LOCALIZATION[language].loginSubtitle}
        </p>
        <button
          onClick={onLogin}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
        >
          {LOCALIZATION[language].loginButton}
        </button>
      </div>
    </div>
  );
};
