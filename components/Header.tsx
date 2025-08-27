
import React from 'react';
import { CodeIcon } from './icons/CodeIcon';

export const Header: React.FC = () => {
  return (
    <header className="py-6 border-b border-slate-800">
      <div className="container mx-auto px-4 flex items-center justify-center space-x-3">
        <CodeIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          Universal Blueprint Generator
        </h1>
      </div>
    </header>
  );
};
