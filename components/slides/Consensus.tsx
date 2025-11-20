import React, { useState } from 'react';
import { Hammer, ShieldCheck, ArrowRight, Zap, Leaf, ArrowLeft, Server, Coins, AlertTriangle, Cpu, Lock } from 'lucide-react';

type ViewState = 'SUMMARY' | 'POW' | 'POS';

const Consensus: React.FC = () => {
  const [view, setView] = useState<ViewState>('SUMMARY');

  if (view === 'POW') {
    return (
      <div className="h-full flex flex-col p-8 animate-fade-in">
        <button 
          onClick={() => setView('SUMMARY')}
          className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors w-fit"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Comparison
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
                <div className="p-3 bg-gray-700 rounded-lg">
                    <Hammer size={32} className="text-gray-300" />
                </div>
                <h2 className="text-4xl font-bold text-white">Proof of Work</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                    The original consensus mechanism (Bitcoin, Ethereum 1.0). It relies on 
                    <strong className="text-white"> computational difficulty</strong> to secure the network.
                </p>
                
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center">
                        <Cpu className="mr-2 text-eth-highlight" /> The Mining Process
                    </h3>
                    <p className="text-sm">
                        Miners compete to solve a cryptographic puzzle: finding a 
                        <code className="mx-1 bg-black px-1 py-0.5 rounded font-mono text-green-400">nonce</code> 
                        that results in a block hash starting with a specific number of zeros.
                    </p>
                    <div className="font-mono text-xs bg-black p-3 rounded text-gray-500 border border-gray-800">
                        keccak256(header + nonce) &lt; target_difficulty
                    </div>
                </div>

                <div className="space-y-2">
                    <h4 className="font-bold text-white">Key Characteristics:</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center bg-gray-800/50 p-2 rounded"><Zap size={16} className="mr-2 text-yellow-500" /> High Energy Consumption</li>
                        <li className="flex items-center bg-gray-800/50 p-2 rounded"><Lock size={16} className="mr-2 text-blue-400" /> Security cost = Hardware + Electricity</li>
                        <li className="flex items-center bg-gray-800/50 p-2 rounded"><Server size={16} className="mr-2 text-purple-400" /> Specialized Hardware (ASICs) required</li>
                    </ul>
                </div>
            </div>
          </div>

          <div className="bg-black rounded-xl border border-gray-800 p-8 flex flex-col items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gray-900 opacity-50 pattern-grid-lg"></div>
             <div className="text-center space-y-4 z-10">
                <div className="animate-bounce text-6xl mb-4">⛏️</div>
                <h3 className="text-2xl font-bold text-gray-300">Mining Simulation</h3>
                <div className="font-mono text-xs text-green-500 space-y-2 opacity-90 text-left bg-gray-900 p-4 rounded border border-gray-700 shadow-xl">
                    <div className="text-red-400">Hash: 0x002f...1a2b [FAIL]</div>
                    <div className="text-red-400">Hash: 0x99a1...c3d4 [FAIL]</div>
                    <div className="text-red-400">Hash: 0x1b4c...9d2e [FAIL]</div>
                    <div className="text-green-400 font-bold animate-pulse">Hash: 0x0000...8f21 [SUCCESS]</div>
                    <div className="text-blue-400 mt-2 border-t border-gray-700 pt-2">Block Reward: 2 ETH</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'POS') {
    return (
      <div className="h-full flex flex-col p-8 animate-fade-in">
        <button 
          onClick={() => setView('SUMMARY')}
          className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors w-fit"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Comparison
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full">
          <div className="space-y-6">
             <div className="flex items-center space-x-4">
                <div className="p-3 bg-eth-primary/20 rounded-lg">
                    <ShieldCheck size={32} className="text-eth-primary" />
                </div>
                <h2 className="text-4xl font-bold text-white">Proof of Stake</h2>
            </div>

            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                    The current Ethereum consensus mechanism. It secures the network using 
                    <strong className="text-white"> economic value (ETH)</strong> rather than energy.
                </p>
                
                <div className="bg-gray-800 p-6 rounded-xl border border-eth-primary/30 space-y-4 relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-4 opacity-10">
                        <Coins size={64} />
                    </div>
                    <h3 className="text-xl font-bold text-white flex items-center">
                        <Coins className="mr-2 text-eth-accent" /> The Validator
                    </h3>
                    <p className="text-sm">
                        Instead of miners, <strong>Validators</strong> propose and attest to blocks.
                        To become a validator, one must deposit <strong className="text-eth-accent">32 ETH</strong> into the smart contract.
                    </p>
                </div>

                <div className="space-y-2">
                    <h4 className="font-bold text-white">Key Mechanisms:</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center bg-gray-800/50 p-2 rounded text-green-400"><Leaf size={16} className="mr-2" /> &gt;99% Energy Reduction</li>
                        <li className="flex items-center bg-gray-800/50 p-2 rounded"><AlertTriangle size={16} className="mr-2 text-red-400" /> Slashing: Bad behavior burns staked ETH</li>
                        <li className="flex items-center bg-gray-800/50 p-2 rounded"><Lock size={16} className="mr-2 text-blue-400" /> Finality: Blocks become irreversible</li>
                    </ul>
                </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-blue-900/20 rounded-xl border border-gray-700 p-8 flex flex-col items-center justify-center relative">
             {/* Visual for PoS */}
             <div className="relative">
                <div className="w-48 h-48 rounded-full border-4 border-eth-primary/30 flex items-center justify-center relative animate-pulse">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white">32</div>
                        <div className="text-xl font-bold text-white">ETH</div>
                        <div className="text-xs text-eth-accent mt-1 tracking-widest">STAKED</div>
                    </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse mr-1"></div>
                    VALIDATING
                </div>
             </div>
             
             <div className="mt-8 space-y-2 text-center w-full max-w-xs">
                 <div className="bg-black/40 rounded px-3 py-2 flex justify-between text-sm">
                    <span className="text-gray-400">Status</span>
                    <span className="text-green-400">Active</span>
                 </div>
                 <div className="bg-black/40 rounded px-3 py-2 flex justify-between text-sm">
                    <span className="text-gray-400">APY</span>
                    <span className="text-eth-accent">~3.5%</span>
                 </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white">Consensus Mechanisms</h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          How the network agrees on the state of the public ledger without a central authority.
        </p>
        <p className="text-sm text-eth-primary animate-pulse">Select a card to explore deeper</p>
      </div>

      <div className="flex flex-col md:flex-row items-center w-full max-w-5xl gap-8">
        {/* PoW Card Button */}
        <button 
            onClick={() => setView('POW')}
            className="flex-1 w-full group bg-gray-800/40 hover:bg-gray-800 border border-gray-700 hover:border-gray-500 p-6 md:p-8 rounded-2xl flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 cursor-pointer"
        >
          <div className="w-16 h-16 bg-gray-700 group-hover:bg-gray-600 rounded-full flex items-center justify-center mb-4 text-gray-400 transition-colors shadow-lg">
            <Hammer size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-300 mb-2 group-hover:text-white">Proof of Work</h3>
          <span className="text-xs font-mono bg-gray-700 text-gray-400 px-2 py-1 rounded mb-4">LEGACY</span>
          <div className="mt-4 text-sm text-eth-primary flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            Click to explore <ArrowRight size={14} className="ml-1" />
          </div>
        </button>

        {/* The Merge Indicator */}
        <div className="flex flex-col items-center text-eth-primary space-y-2 shrink-0 opacity-50">
          <div className="text-xs font-mono uppercase tracking-widest font-bold">The Merge</div>
          <ArrowRight size={32} className="rotate-90 md:rotate-0" />
          <div className="text-[10px] text-gray-500">Sept 2022</div>
        </div>

        {/* PoS Card Button */}
        <button 
            onClick={() => setView('POS')}
            className="flex-1 w-full group bg-gradient-to-b from-gray-800 to-eth-dark hover:to-gray-800 border-2 border-eth-primary hover:shadow-eth-primary/30 p-6 md:p-8 rounded-2xl flex flex-col items-center text-center transform md:scale-105 transition-all duration-300 shadow-2xl shadow-eth-primary/20 hover:-translate-y-2 cursor-pointer"
        >
          <div className="w-16 h-16 bg-eth-primary/20 group-hover:bg-eth-primary/30 rounded-full flex items-center justify-center mb-4 text-eth-primary transition-colors shadow-inner">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Proof of Stake</h3>
          <span className="text-xs font-mono bg-eth-primary text-white px-2 py-1 rounded mb-4">CURRENT</span>
          <div className="mt-4 text-sm text-white flex items-center opacity-0 group-hover:opacity-100 transition-opacity font-bold">
            Click to explore <ArrowRight size={14} className="ml-1" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default Consensus;