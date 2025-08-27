
import React, { useState } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface ResultDisplayProps {
  result: string;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatResult = (text: string) => {
    return text
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-bold mt-6 mb-3 text-cyan-400">{line.substring(4)}</h3>;
        }
        if (line.startsWith('**')) {
            const parts = line.split('**');
            return <p key={index} className="my-2"><strong className="text-slate-200 font-semibold">{parts[1]}</strong>{parts[2]}</p>
        }
        if (line.startsWith('- ')) {
          return <li key={index} className="ml-6 list-disc text-slate-300">{line.substring(2)}</li>;
        }
        if (line.trim() === '---') {
            return <hr key={index} className="my-6 border-slate-700" />;
        }
        return <p key={index} className="text-slate-300 my-1">{line}</p>;
      });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Generated Blueprint
        </h2>
        <div className="flex space-x-2">
            <button
                onClick={handleCopy}
                className="flex items-center px-3 py-1.5 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-md text-sm transition-colors"
            >
                <ClipboardIcon className="w-4 h-4 mr-2" />
                {copied ? 'Copied!' : 'Copy'}
            </button>
            <button
                onClick={onReset}
                className="px-3 py-1.5 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-md text-sm transition-colors"
            >
                New Blueprint
            </button>
        </div>
      </div>
      
      <div className="prose prose-invert prose-sm sm:prose-base max-w-none bg-slate-900/50 p-4 sm:p-6 rounded-lg border border-slate-800 h-[60vh] overflow-y-auto">
        {formatResult(result)}
      </div>
    </div>
  );
};
