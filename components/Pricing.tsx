
import React, { useState } from 'react';
import { Language } from '../types';
import { LOCALIZATION } from '../constants';
import { CheckIcon } from './Icons';

interface PricingProps {
  language: Language;
}

const Plan: React.FC<{ title: string; desc: string; price: string; features: string[]; buttonText: string; isPopular?: boolean }> = ({ title, desc, price, features, buttonText, isPopular }) => (
  <div className={`relative bg-gray-800/50 p-8 rounded-2xl border ${isPopular ? 'border-indigo-500' : 'border-gray-700'}`}>
    {isPopular && <div className="absolute top-0 ltr:-translate-y-1/2 rtl:translate-y-1/2 ltr:left-1/2 rtl:right-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
    <h3 className="text-2xl font-semibold text-white">{title}</h3>
    <p className="text-gray-400 mt-2">{desc}</p>
    <p className="mt-6">
      <span className="text-4xl font-bold text-white">{price}</span>
      <span className="text-gray-400">/ month</span>
    </p>
    <button className={`w-full mt-6 py-3 rounded-lg font-semibold transition-colors ${isPopular ? 'bg-indigo-500 text-white hover:bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}>{buttonText}</button>
    <ul className="mt-8 space-y-4 text-gray-300">
      {features.map((feature, i) => (
        <li key={i} className="flex items-center gap-3">
          <CheckIcon className="w-5 h-5 text-indigo-400" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const Pricing: React.FC<PricingProps> = ({ language }) => {
  const [isYearly, setIsYearly] = useState(false);
  const T = LOCALIZATION[language];

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white">{T.pricingTitle}</h2>
        <p className="text-gray-400 mt-4">{T.pricingSubtitle}</p>
        
        <div className="mt-8 flex justify-center items-center gap-4">
          <span className={`font-medium ${!isYearly ? 'text-white' : 'text-gray-400'}`}>{T.monthly}</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={isYearly} onChange={() => setIsYearly(!isYearly)} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-focus:ring-4 peer-focus:ring-indigo-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
          <span className={`font-medium ${isYearly ? 'text-white' : 'text-gray-400'}`}>{T.yearly}</span>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Plan 
          title={T.starter}
          desc={T.starterDesc}
          price={isYearly ? '$24' : T.starterPrice}
          features={['1 AI Agent', '1,000 Interactions/mo', 'Basic Analytics', 'Email Support']}
          buttonText="Get Started"
        />
        <Plan 
          title={T.pro}
          desc={T.proDesc}
          price={isYearly ? '$65' : T.proPrice}
          features={['5 AI Agents', '10,000 Interactions/mo', 'Advanced Analytics', 'Priority Support', 'API Access']}
          buttonText="Start Free Trial"
          isPopular
        />
        <Plan 
          title={T.enterprise}
          desc={T.enterpriseDesc}
          price="Custom"
          features={['Unlimited Agents', 'Unlimited Interactions', 'Dedicated Support', 'Custom Integrations', 'SSO']}
          buttonText={T.contactSales}
        />
      </div>
    </div>
  );
};
