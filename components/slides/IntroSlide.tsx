import React from 'react';
import { Terminal } from 'lucide-react';

const IntroSlide: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-8 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black">
      <div className="w-24 h-24 bg-eth-primary/20 rounded-full flex items-center justify-center animate-pulse">
        <Terminal size={48} className="text-eth-primary" />
      </div>
      
      <div className="space-y-4">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white">
          EVM <span className="text-transparent bg-clip-text bg-gradient-to-r from-eth-primary to-eth-accent">MASTERY</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Technical Deep Dive into Ethereum Virtual Machine Architecture & Token Standards
        </p>
      </div>

      <div className="flex items-center space-x-8 mt-12 text-sm font-mono text-gray-500">
        <span>SOLIDITY 0.8.x</span>
        <span>•</span>
        <span>ASSEMBLY</span>
        <span>•</span>
        <span>STANDARDS</span>
      </div>

      <div className="absolute bottom-12 text-xs text-gray-600 animate-bounce">
        Press Arrow Keys or Use Navigation to Start
      </div>
    </div>
  );
};

export default IntroSlide;