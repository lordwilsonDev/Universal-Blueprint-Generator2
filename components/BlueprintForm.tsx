
import React from 'react';
import type { BlueprintOptions } from '../types';
import { EXAMPLE_BLUEPRINTS, COMPLIANCE_OPTIONS } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';


interface BlueprintFormProps {
  blueprintText: string;
  setBlueprintText: (text: string) => void;
  options: BlueprintOptions;
  setOptions: React.Dispatch<React.SetStateAction<BlueprintOptions>>;
  onGenerate: () => void;
  loadExample: (text: string, opts: Partial<BlueprintOptions>) => void;
  error: string | null;
}

const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-lg font-semibold text-slate-300 mb-3">{title}</h3>
    {children}
  </div>
);

const SelectInput: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[] }> = ({ label, value, onChange, options }) => (
    <div className="relative">
        <label htmlFor={label} className="block text-sm font-medium text-slate-400 mb-1">{label}</label>
        <select
            id={label}
            value={value}
            onChange={onChange}
            className="w-full bg-slate-800/50 border border-slate-700 rounded-md py-2 px-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors"
        >
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <ChevronDownIcon className="w-5 h-5 text-slate-400 absolute right-3 top-9 pointer-events-none" />
    </div>
);


export const BlueprintForm: React.FC<BlueprintFormProps> = ({
  blueprintText,
  setBlueprintText,
  options,
  setOptions,
  onGenerate,
  loadExample,
  error
}) => {
  const handleOptionChange = <K extends keyof BlueprintOptions,>(key: K, value: BlueprintOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const handleComplianceChange = (c: string) => {
    const newCompliance = options.compliance.includes(c)
      ? options.compliance.filter(item => item !== c)
      : [...options.compliance, c];
    handleOptionChange('compliance', newCompliance);
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Describe Your System</h2>
      <p className="text-center text-slate-400 mb-8">Turn any idea into a production-ready system in minutes.</p>

      <FormSection title="1. Start with an idea or an example">
        <textarea
          className="w-full h-28 bg-slate-800/50 border border-slate-700 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors placeholder-slate-500"
          placeholder="e.g., An e-commerce platform with real-time inventory"
          value={blueprintText}
          onChange={(e) => setBlueprintText(e.target.value)}
        />
        <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-sm text-slate-400 self-center mr-2">Examples:</span>
            {EXAMPLE_BLUEPRINTS.map(ex => (
                <button
                    key={ex.name}
                    onClick={() => loadExample(ex.blueprintText, ex.options)}
                    className="px-3 py-1 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-full text-sm transition-colors"
                >
                    {ex.name}
                </button>
            ))}
        </div>
      </FormSection>

      <FormSection title="2. Specify options & constraints">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SelectInput label="Scale" value={options.scale} onChange={(e) => handleOptionChange('scale', e.target.value as BlueprintOptions['scale'])} options={['startup', 'enterprise', 'global']} />
            <SelectInput label="Frontend" value={options.frontend} onChange={(e) => handleOptionChange('frontend', e.target.value as BlueprintOptions['frontend'])} options={['React', 'Vue', 'Svelte', 'Angular', 'None']} />
            <SelectInput label="Backend" value={options.backend} onChange={(e) => handleOptionChange('backend', e.target.value as BlueprintOptions['backend'])} options={['Node.js', 'Python', 'Go', 'Java', 'None']} />
            <SelectInput label="Database" value={options.database} onChange={(e) => handleOptionChange('database', e.target.value as BlueprintOptions['database'])} options={['PostgreSQL', 'MongoDB', 'MySQL', 'DynamoDB', 'None']} />
            <SelectInput label="Hosting" value={options.hosting} onChange={(e) => handleOptionChange('hosting', e.target.value as BlueprintOptions['hosting'])} options={['AWS', 'GCP', 'Azure', 'Vercel', 'None']} />
         </div>
         <div className="mt-4">
            <label className="block text-sm font-medium text-slate-400 mb-2">Compliance</label>
            <div className="flex flex-wrap gap-3">
                {COMPLIANCE_OPTIONS.map(c => (
                    <label key={c} className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={options.compliance.includes(c)}
                            onChange={() => handleComplianceChange(c)}
                            className="h-4 w-4 rounded bg-slate-700 border-slate-600 text-cyan-500 focus:ring-cyan-500"
                        />
                        <span className="text-slate-300">{c}</span>
                    </label>
                ))}
            </div>
         </div>
      </FormSection>

      {error && <p className="text-red-400 text-center my-4">{error}</p>}

      <div className="mt-8 text-center">
        <button
          onClick={onGenerate}
          className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 transform hover:scale-105"
        >
          <SparklesIcon className="w-5 h-5 mr-2" />
          Generate Blueprint
        </button>
      </div>
    </div>
  );
};
