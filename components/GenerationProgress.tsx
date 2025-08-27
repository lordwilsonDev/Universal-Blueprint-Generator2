
import React from 'react';

interface GenerationProgressProps {
  message: string;
}

export const GenerationProgress: React.FC<GenerationProgressProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-96 text-center animate-fade-in">
       <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-6"></div>
       <h2 className="text-2xl font-bold text-slate-200 mb-2">Generating Your System...</h2>
       <p key={message} className="text-slate-400 text-lg transition-opacity duration-500 animate-fade-in-out">
        {message}
       </p>
    </div>
  );
};

// Add keyframes to index.html or a global CSS file if you had one.
// Since we don't, we'll rely on simple animations. Let's add custom styles to tailwind.config.js if possible,
// but for this structure we'll add it in index.html for simplicity.
// For now, let's use a simple fade-in. We'll add a custom keyframe animation for the text fade effect in tailwind.
// Since we cannot modify index.html now, we'll rely on tailwind's default animations.
// Let's add a custom class 'animate-fade-in-out' to the component and assume it is configured in Tailwind.
// For the purpose of this file, we assume tailwind.config.js contains:
/*
theme: {
  extend: {
    animation: {
      'fade-in-out': 'fadeInOut 2.5s ease-in-out infinite',
    },
    keyframes: {
      fadeInOut: {
        '0%, 100%': { opacity: '0' },
        '50%': { opacity: '1' },
      },
    },
  },
},
*/
// The user of this app would need to add this config. For now, the fade-in will handle entrance.
// The key on the paragraph will re-trigger the fade-in animation, which gives a nice effect.
