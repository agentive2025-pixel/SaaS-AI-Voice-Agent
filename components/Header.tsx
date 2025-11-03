
import React from 'react';
import { Language, Page } from '../types';
import { LOCALIZATION } from '../constants';
import { BotIcon, GlobeIcon } from './Icons';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ language, setLanguage, currentPage, setCurrentPage }) => {
  const navItems: { id: Page; labelKey: string }[] = [
    { id: 'chat', labelKey: 'chat' },
    { id: 'dashboard', labelKey: 'dashboard' },
    { id: 'pricing', labelKey: 'pricing' },
  ];

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500 p-2 rounded-lg">
            <BotIcon className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">{LOCALIZATION[language].logo}</h1>
        </div>

        <nav className="hidden md:flex items-center gap-2 bg-gray-800 p-1 rounded-full">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                currentPage === item.id 
                  ? 'bg-indigo-500 text-white' 
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              {LOCALIZATION[language][item.labelKey]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative">
            <GlobeIcon className="w-5 h-5 text-gray-400 absolute top-1/2 -translate-y-1/2 ltr:left-3 rtl:right-3 pointer-events-none" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-gray-800 border border-gray-700 rounded-full py-2 ltr:pl-10 rtl:pr-10 ltr:pr-4 rtl:pl-4 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              aria-label="Select language"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
