import React, { useState } from "react";
import { ArrowRight, Wallet, RefreshCcw } from "lucide-react";
import { DEMO_WALLETS, SOLIDITY_SNIPPET_ERC20 } from "../../constants";
import CodeBlock from "../CodeBlock";

const Erc20Demo: React.FC = () => {
  const [wallets, setWallets] = useState(DEMO_WALLETS);
  const [txHistory, setTxHistory] = useState<string[]>([]);
  const [transferAmount, setTransferAmount] = useState<number>(100);

  const handleTransfer = (fromIndex: number, toIndex: number) => {
    const fromWallet = wallets[fromIndex];
    const toWallet = wallets[toIndex];

    if (fromWallet.balance < transferAmount) {
      alert("Insufficient balance!");
      return;
    }

    const newWallets = [...wallets];
    newWallets[fromIndex] = {
      ...fromWallet,
      balance: fromWallet.balance - transferAmount,
    };
    newWallets[toIndex] = {
      ...toWallet,
      balance: toWallet.balance + transferAmount,
    };

    setWallets(newWallets);
    setTxHistory((prev) =>
      [
        `Tx: ${fromWallet.name} sent ${transferAmount} INT to ${toWallet.name}`,
        ...prev,
      ].slice(0, 3)
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 h-full">
      {/* Left: Theory & Code */}
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">
            ERC-20 Standard
          </h2>
          <p className="text-gray-400">
            The standard for fungible tokens. Every token is identical to
            another (like fiat currency).
          </p>
        </div>

        <CodeBlock code={SOLIDITY_SNIPPET_ERC20} language="solidity" />

        <div className="bg-eth-card p-4 rounded-lg text-sm text-gray-300">
          <h4 className="font-bold text-eth-accent mb-2">Key Functions</h4>
          <ul className="grid grid-cols-2 gap-2 font-mono text-xs">
            <li>• totalSupply()</li>
            <li>• balanceOf(account)</li>
            <li>• transfer(to, amount)</li>
            <li>• approve(spender, amount)</li>
          </ul>
        </div>
      </div>

      {/* Right: Interactive Simulation */}
      <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-eth-primary flex items-center">
            <Wallet className="mr-2" /> Live Ledger State
          </h3>
          <button
            onClick={() => {
              setWallets(DEMO_WALLETS);
              setTxHistory([]);
            }}
            className="p-2 hover:bg-gray-700 rounded-full text-gray-400"
          >
            <RefreshCcw size={18} />
          </button>
        </div>

        {/* Wallets Visual */}
        <div className="space-y-4 flex-1">
          {wallets.map((wallet, index) => (
            <div
              key={wallet.address}
              className="bg-eth-dark p-4 rounded-xl flex items-center justify-between border border-gray-700 hover:border-eth-accent transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                  {wallet.name[0]}
                </div>
                <div>
                  <div className="font-bold text-white">{wallet.name}</div>
                  <div className="text-xs font-mono text-gray-500">
                    {wallet.address}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xl font-mono text-eth-accent">
                  {wallet.balance} INT
                </div>
                {index === 0 && (
                  <div className="flex space-x-2 mt-2">
                    <button
                      onClick={() => handleTransfer(0, 1)}
                      className="px-2 py-1 bg-gray-700 hover:bg-eth-primary text-[10px] rounded text-white transition-colors"
                    >
                      Send to Bob
                    </button>
                    <button
                      onClick={() => handleTransfer(0, 2)}
                      className="px-2 py-1 bg-gray-700 hover:bg-eth-primary text-[10px] rounded text-white transition-colors"
                    >
                      Send to Charlie
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tx Log */}
        <div className="mt-6 p-4 bg-black rounded-lg font-mono text-xs text-green-400 h-32 overflow-hidden border border-gray-800">
          <div className="text-gray-500 mb-2 border-b border-gray-800 pb-1">
            Network Events (Logs)
          </div>
          {txHistory.map((tx, i) => (
            <div key={i} className="mb-1 animate-pulse">
              &gt; {tx}
            </div>
          ))}
          {txHistory.length === 0 && (
            <span className="text-gray-600">Waiting for transactions...</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Erc20Demo;
