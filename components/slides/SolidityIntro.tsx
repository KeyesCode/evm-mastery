import React, { useState } from 'react';
import { Shield, Database, Radio, Zap, ArrowLeft, Box, Eye, FileCode } from 'lucide-react';
import CodeBlock from '../CodeBlock';

const TOPICS = [
  {
    id: 'dataloc',
    title: 'Data Locations',
    icon: Database,
    color: 'text-blue-400',
    desc: 'Storage vs Memory vs Calldata',
    detail: 'Understanding where data lives is crucial for gas optimization. "Storage" is permanent and expensive (SSTORE). "Memory" is temporary and cleared after execution. "Calldata" is read-only input, cheapest for function arguments.',
    code: `function process(uint[] calldata nums) external {
    // 'calldata' avoids copying to memory (Gas Saver)
    
    // 'storage' reference (pointer to blockchain state)
    User storage u = users[msg.sender];
    
    // 'memory' copy (temporary variable)
    string memory tempName = u.name;
}`
  },
  {
    id: 'modifiers',
    title: 'Modifiers',
    icon: Shield,
    color: 'text-green-400',
    desc: 'Custom Reusable Logic Hooks',
    detail: 'Modifiers let you change the behavior of functions in a declarative way. They are commonly used for access control. The \`_;\` symbol is a placeholder where the original function body is inserted.',
    code: `modifier onlyOwner() {
    require(msg.sender == owner, "Not Owner");
    _; // Original function body executes here
}

function destroy() public onlyOwner {
    // Only executes if require passes
    selfdestruct(payable(owner));
}`
  },
  {
    id: 'events',
    title: 'Events & Logs',
    icon: Radio,
    color: 'text-purple-400',
    desc: 'Off-chain Communication',
    detail: 'Smart contracts cannot natively read events. Events are strictly for off-chain consumers (like your frontend) to index and track state changes cheaply compared to storing data.',
    code: `event Transfer(address indexed from, address to, uint amount);

function send(address to, uint amount) external {
    balances[msg.sender] -= amount;
    balances[to] += amount;
    
    // Emits log to blockchain for dApp
    emit Transfer(msg.sender, to, amount);
}`
  },
  {
    id: 'mutability',
    title: 'View vs Pure',
    icon: Eye,
    color: 'text-yellow-400',
    desc: 'State Access Modes',
    detail: 'Functions marked \`view\` can read state but not modify it. Functions marked \`pure\` cannot even read state (like math helpers). Calling these externally is free (no gas)!',
    code: `uint256 public count;

// Reads state (Free if called externally)
function getCount() external view returns (uint) {
    return count;
}

// No state access (Math helper)
function add(uint a, uint b) external pure returns (uint) {
    return a + b;
}`
  },
  {
    id: 'mappings',
    title: 'Mappings',
    icon: Box,
    color: 'text-red-400',
    desc: 'O(1) Hash Tables',
    detail: 'Mappings are hash tables where every possible key exists and is mapped to a value whose byte-representation is all zeros. They are not iterable.',
    code: `mapping(address => uint256) public balances;
mapping(address => mapping(address => bool)) public allowance;

function check(address user) public view returns (uint) {
    // Returns 0 if not set, no "undefined" or "null" error
    return balances[user];
}`
  },
  {
    id: 'payable',
    title: 'Payable',
    icon: Zap,
    color: 'text-orange-400',
    desc: 'Receiving Ether',
    detail: 'Functions must be explicitly marked \`payable\` to receive ETH. Sending ETH to a non-payable function will revert the transaction.',
    code: `// Function can accept ETH
function deposit() external payable {
    require(msg.value > 0, "Send ETH");
    balances[msg.sender] += msg.value;
}

// Special function for receiving plain ETH transfers
receive() external payable {}`
  }
];

const SolidityIntro: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);

  const activeTopic = TOPICS.find(t => t.id === activeTopicId);

  return (
    <div className="h-full w-full flex flex-col p-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-2 flex items-center justify-center">
          <FileCode className="mr-3 text-eth-primary" size={40} />
          Solidity Deep Dive
        </h2>
        <p className="text-gray-400">Click on a card to inspect the code patterns.</p>
      </div>

      {/* Added padding p-10 to prevent hover clipping from overflow-hidden */}
      <div className="flex-1 flex relative overflow-hidden p-10">
        {/* Grid View */}
        <div className={`w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 ${activeTopic ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}>
          {TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setActiveTopicId(topic.id)}
              className="bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-eth-primary/50 p-6 rounded-xl text-left transition-all group hover:-translate-y-1 hover:shadow-xl relative z-0 hover:z-10"
            >
              <div className={`p-3 rounded-lg bg-gray-900 w-fit mb-4 border border-gray-700 ${topic.color} group-hover:scale-110 transition-transform`}>
                <topic.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{topic.title}</h3>
              <p className="text-sm text-gray-500 font-mono mb-3">{topic.desc}</p>
              <div className="text-xs text-eth-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                View Code <ArrowLeft className="rotate-180 ml-1" size={12} />
              </div>
            </button>
          ))}
        </div>

        {/* Detail View */}
        <div className={`w-full absolute inset-0 flex items-center justify-center transition-all duration-500 pointer-events-none ${activeTopic ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-full'}`}>
           {activeTopic && (
             <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 bg-gray-800/50 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-2xl">
                
                {/* Left: Explanation */}
                <div className="space-y-6">
                  <button 
                    onClick={() => setActiveTopicId(null)}
                    className="flex items-center text-gray-400 hover:text-white transition-colors text-sm uppercase font-bold tracking-wider"
                  >
                    <ArrowLeft size={16} className="mr-2" /> Back to Grid
                  </button>

                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg bg-gray-900 border border-gray-700 ${activeTopic.color}`}>
                       <activeTopic.icon size={32} />
                    </div>
                    <h3 className="text-3xl font-bold text-white">{activeTopic.title}</h3>
                  </div>

                  <p className="text-lg text-gray-300 leading-relaxed">
                    {activeTopic.detail}
                  </p>
                  
                  <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <h4 className="text-blue-400 font-bold mb-1 text-sm">Interview Tip</h4>
                    <p className="text-xs text-gray-400">
                      Always mention gas costs when discussing {activeTopic.title.toLowerCase()}.
                    </p>
                  </div>
                </div>

                {/* Right: Code */}
                <div className="h-full flex flex-col">
                  <div className="flex-1 shadow-2xl">
                    <CodeBlock code={activeTopic.code} />
                  </div>
                </div>

             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default SolidityIntro;