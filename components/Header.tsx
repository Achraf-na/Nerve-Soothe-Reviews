
import React from 'react';
import { GlobeIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-gray-200">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <a href="#" className="flex items-center space-x-2 text-xl font-semibold text-gray-800">
              <GlobeIcon className="w-7 h-7 text-blue-600" />
              <span>Nerve Soothe Reviews</span>
            </a>
          </div>
          <div className="flex items-center">
            <a
              href="https://tinyurl.com/Nerve-Soothe-Official"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Visit Official Website
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 ml-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18m-6-4 4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;