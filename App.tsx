
import React, { useState, useEffect, useCallback } from 'react';
import { BlueprintForm } from './components/BlueprintForm';
import { GenerationProgress } from './components/GenerationProgress';
import { ResultDisplay } from './components/ResultDisplay';
import { Header } from './components/Header';
import { generateSystemBlueprint } from './services/geminiService';
import type { BlueprintOptions } from './types';
import { PROGRESS_MESSAGES, INITIAL_OPTIONS } from './constants';

const App: React.FC = () => {
  const [blueprintText, setBlueprintText] = useState<string>('');
  const [options, setOptions] = useState<BlueprintOptions>(INITIAL_OPTIONS);
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generationResult, setGenerationResult] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const [currentProgressMessage, setCurrentProgressMessage] = useState<string>('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setCurrentProgressMessage(PROGRESS_MESSAGES[0]);
      let messageIndex = 0;
      interval = setInterval(() => {
        messageIndex = (messageIndex + 1) % PROGRESS_MESSAGES.length;
        setCurrentProgressMessage(PROGRESS_MESSAGES[messageIndex]);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleGenerate = useCallback(async () => {
    if (!blueprintText.trim()) {
      setError('Blueprint description cannot be empty.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGenerationResult('');

    try {
      const result = await generateSystemBlueprint(blueprintText, options);
      setGenerationResult(result);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Generation failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [blueprintText, options]);

  const handleReset = () => {
    setBlueprintText('');
    setOptions(INITIAL_OPTIONS);
    setGenerationResult('');
    setError(null);
    setIsLoading(false);
  };

  const loadExample = (text: string, opts: Partial<BlueprintOptions>) => {
    setBlueprintText(text);
    setOptions(prev => ({ ...prev, ...opts }));
    setGenerationResult('');
    setError(null);
  };
  
  return (
    <div className="min-h-screen bg-[#0a0e14] text-gray-200 font-sans antialiased">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <div className="bg-[#101827] p-6 sm:p-8 rounded-2xl shadow-2xl shadow-cyan-500/10 border border-slate-800 transition-all duration-300">
          {!generationResult && !isLoading && (
            <BlueprintForm
              blueprintText={blueprintText}
              setBlueprintText={setBlueprintText}
              options={options}
              setOptions={setOptions}
              onGenerate={handleGenerate}
              loadExample={loadExample}
              error={error}
            />
          )}
          {isLoading && <GenerationProgress message={currentProgressMessage} />}
          {generationResult && !isLoading && (
            <ResultDisplay result={generationResult} onReset={handleReset} />
          )}
        </div>
        <footer className="text-center mt-8 text-slate-500 text-sm">
            <p>Powered by Gemini. Blueprints are AI-generated and for illustrative purposes.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
