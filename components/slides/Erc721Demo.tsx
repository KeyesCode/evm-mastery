import React, { useState } from 'react';
import { Image as ImageIcon, User, ChevronRight } from 'lucide-react';

const MOCK_NFTS = [
  { id: 1, url: 'https://picsum.photos/300/300?random=1', name: 'CryptoPunk #1', owner: '0xA...1' },
  { id: 2, url: 'https://picsum.photos/300/300?random=2', name: 'Bored Ape #99', owner: '0xB...2' },
  { id: 3, url: 'https://picsum.photos/300/300?random=3', name: 'Art Blocks #5', owner: '0xC...3' },
];

const Erc721Demo: React.FC = () => {
  const [selectedNft, setSelectedNft] = useState(MOCK_NFTS[0]);

  return (
    <div className="flex flex-col h-full p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-eth-highlight mb-2">ERC-721: Non-Fungible Tokens</h2>
        <p className="text-gray-400">Unique assets. tokenId represents a distinct entry in the mapping.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Card Viewer */}
        <div className="md:col-span-1 flex justify-center">
           <div className="bg-white p-4 rounded-2xl shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-all duration-500 max-w-xs">
             <img 
               src={selectedNft.url} 
               alt={selectedNft.name} 
               className="rounded-xl aspect-square object-cover mb-4"
             />
             <div className="flex justify-between items-center text-black">
               <div>
                 <h3 className="font-bold text-lg">{selectedNft.name}</h3>
                 <div className="flex items-center text-gray-500 text-xs">
                   <User size={12} className="mr-1" />
                   Owner: {selectedNft.owner}
                 </div>
               </div>
               <div className="bg-eth-primary text-white px-2 py-1 rounded text-xs font-bold">ETH</div>
             </div>
           </div>
        </div>

        {/* Logic/Interface */}
        <div className="md:col-span-2 bg-gray-800 rounded-xl p-8 border border-gray-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
             <ImageIcon size={200} />
          </div>
          
          <h3 className="text-xl font-bold text-white mb-4">Mapping Structure</h3>
          <div className="font-mono text-sm bg-gray-900 p-4 rounded-lg border border-gray-700 mb-6">
            <span className="text-purple-400">mapping</span>(uint256 =&gt; address) <span className="text-yellow-400">private</span> _owners;<br/>
            <span className="text-purple-400">mapping</span>(address =&gt; uint256) <span className="text-yellow-400">private</span> _balances;
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Select Token ID to Inspect</h4>
            <div className="flex space-x-4">
              {MOCK_NFTS.map((nft) => (
                <button
                  key={nft.id}
                  onClick={() => setSelectedNft(nft)}
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    selectedNft.id === nft.id 
                      ? 'bg-eth-primary border-eth-primary text-white' 
                      : 'bg-gray-700 border-gray-600 hover:bg-gray-600'
                  }`}
                >
                  Token #{nft.id}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center text-gray-400 text-sm">
            <span className="mr-2 text-eth-accent">Real-world use:</span> 
            Digital Art, Real Estate, Identity, Gaming Items.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Erc721Demo;