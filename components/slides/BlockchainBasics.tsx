import React, { useState, useEffect } from 'react';
import { Link, ArrowRight, Lock, Globe, Info } from 'lucide-react';
import { BlockData } from '../../types';

const BlockchainBasics: React.FC = () => {
  const [blocks, setBlocks] = useState<BlockData[]>([]);

  useEffect(() => {
    // Initialize with Genesis Block
    const genesis: BlockData = {
      hash: '0x0000...8df1',
      prevHash: '0x0000...0000',
      nonce: 1024,
      transactions: 12
    };
    setBlocks([genesis]);
  }, []);

  const addBlock = () => {
    setBlocks(prev => {
      const lastBlock = prev[prev.length - 1];
      const newBlock: BlockData = {
        hash: `0x${Math.random().toString(16).substr(2, 8)}...`,
        prevHash: lastBlock.hash,
        nonce: Math.floor(Math.random() * 10000),
        transactions: Math.floor(Math.random() * 50) + 1
      };
      return [...prev, newBlock];
    });
  };

  return (
    <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
      <div className="text-center space-y-4 px-4">
        <h2 className="text-3xl font-bold text-eth-accent flex items-center justify-center gap-3">
          The Public Ledger <Globe className="text-blue-400 animate-pulse" />
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
          The blockchain is a <strong className="text-white">public, decentralized database</strong>. 
          Unlike a bank's private server, everyone has a copy of this ledger.
          Transactions are transparent, verifiable by anyone, and once recorded in a block, 
          they form an immutable history.
        </p>
      </div>

      {/* Block Visualizer */}
      <div className="flex items-center space-x-2 overflow-x-auto w-full px-4 py-8 min-h-[280px] max-w-6xl bg-black/20 rounded-xl border border-gray-800/50">
        {blocks.map((block, index) => (
          <div key={index} className="flex items-center animate-fade-in-right flex-shrink-0">
            <div className={`w-64 border-2 rounded-xl p-4 flex flex-col space-y-3 relative shadow-lg transition-all duration-300 ${index === 0 ? 'bg-yellow-900/20 border-yellow-600/50' : 'bg-eth-card border-gray-700 hover:border-eth-primary'}`}>
              
              <div className="absolute -top-3 left-4 bg-eth-dark px-2 text-xs text-eth-primary font-mono flex items-center border border-gray-800 rounded">
                Block #{index} 
                {index === 0 && <span className="ml-2 text-yellow-400 font-bold animate-pulse">(Genesis Block)</span>}
              </div>
              
              <div className="space-y-1 pt-2">
                <div className="text-xs text-gray-500 uppercase">Hash</div>
                <div className="text-sm font-mono text-white truncate">{block.hash}</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-gray-500 uppercase">Prev Hash</div>
                <div className={`text-sm font-mono truncate ${index === 0 ? 'text-gray-500 italic' : 'text-eth-accent'}`}>
                  {block.prevHash}
                </div>
              </div>

              <div className="flex justify-between pt-2 border-t border-gray-700/50">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500">Nonce</span>
                  <span className="text-xs font-mono">{block.nonce}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text--[10px] text-gray-500">Tx Count</span>
                  <span className="text-xs font-mono">{block.transactions}</span>
                </div>
              </div>
            </div>

            {index < blocks.length && (
              <div className="px-2 text-gray-600">
                <Link size={24} />
              </div>
            )}
          </div>
        ))}

        <button 
          onClick={addBlock}
          className="flex flex-col items-center justify-center flex-shrink-0 w-32 h-32 border-2 border-dashed border-gray-600 rounded-xl text-gray-500 hover:text-eth-primary hover:border-eth-primary hover:bg-gray-800 transition-all ml-4"
        >
          <div className="mb-2">+ Mine Block</div>
          <Lock size={20} />
        </button>
      </div>

      {/* Educational Explanations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        <div className="bg-yellow-900/10 p-4 rounded-lg border border-yellow-700/30 flex items-start space-x-3">
           <Info className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
           <div>
             <h3 className="text-yellow-400 font-bold mb-1 text-sm">What is a Genesis Block?</h3>
             <p className="text-xs text-gray-300 leading-relaxed">
               Block 0 is the ancestor that every other block can trace its lineage back to. 
               It is <strong className="text-white">hardcoded</strong> into the protocol software and has no previous block to reference (PrevHash is zero).
             </p>
           </div>
        </div>
        <div className="bg-eth-primary/10 p-4 rounded-lg border border-eth-primary/30 flex items-start space-x-3">
           <Link className="text-eth-primary flex-shrink-0 mt-1" size={20} />
           <div>
             <h3 className="text-eth-primary font-bold mb-1 text-sm">The Chain of Trust</h3>
             <p className="text-xs text-gray-300 leading-relaxed">
               Because every block contains the unique hash of the previous block, changing any historical record would require re-mining that block and every subsequent block. This makes the history <strong>immutable</strong>.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BlockchainBasics;