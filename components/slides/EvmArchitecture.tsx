import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Layers,
  Fuel,
  AlertTriangle,
  Play,
  RefreshCw,
  CheckCircle,
  XCircle,
  Terminal,
  ArrowRight,
  Database,
} from "lucide-react";

const GAS_DATA = [
  { name: "Computation", value: 21000 },
  { name: "State Access (SLOAD)", value: 2100 },
  { name: "State Write (SSTORE)", value: 20000 },
  { name: "Log Emission", value: 375 },
];

const STATE_DATA = [
  { name: "World State", size: 100 },
  { name: "Account State", size: 75 },
  { name: "Storage Trie", size: 50 },
  { name: "Code Hash", size: 25 },
];

// Demo Script: (5 + 3) * 2 = 16
const DEMO_SCRIPT = [
  {
    pc: 0,
    hex: "60",
    operand: "05",
    mnemonic: "PUSH1",
    description: "Push value 5 onto stack",
  },
  {
    pc: 2,
    hex: "60",
    operand: "03",
    mnemonic: "PUSH1",
    description: "Push value 3 onto stack",
  },
  {
    pc: 4,
    hex: "01",
    operand: null,
    mnemonic: "ADD",
    description: "Pop 2 items, Push Sum (8)",
  },
  {
    pc: 5,
    hex: "60",
    operand: "02",
    mnemonic: "PUSH1",
    description: "Push value 2 onto stack",
  },
  {
    pc: 7,
    hex: "02",
    operand: null,
    mnemonic: "MUL",
    description: "Pop 2 items, Push Product (16)",
  },
];

type Tab = "ARCH" | "GAS" | "OPCODES";

const EvmArchitecture: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("ARCH");

  // Gas Simulator State
  const [gasLimit, setGasLimit] = useState(21000);
  const [txCost, setTxCost] = useState(21000);
  const [simStatus, setSimStatus] = useState<"IDLE" | "SUCCESS" | "OOG">(
    "IDLE"
  );

  // Opcode Visualizer State
  const [pcIndex, setPcIndex] = useState(-1); // -1 means not started
  const [stack, setStack] = useState<number[]>([]);

  const runSimulation = () => {
    if (txCost > gasLimit) {
      setSimStatus("OOG");
    } else {
      setSimStatus("SUCCESS");
    }
  };

  const stepOpcode = () => {
    if (pcIndex >= DEMO_SCRIPT.length - 1) return;

    const nextIndex = pcIndex + 1;
    const op = DEMO_SCRIPT[nextIndex];
    setPcIndex(nextIndex);

    const newStack = [...stack];

    switch (op.mnemonic) {
      case "PUSH1":
        newStack.push(parseInt(op.operand!, 16));
        break;
      case "ADD": {
        const a = newStack.pop()!;
        const b = newStack.pop()!;
        newStack.push(a + b);
        break;
      }
      case "MUL": {
        const a = newStack.pop()!;
        const b = newStack.pop()!;
        newStack.push(a * b);
        break;
      }
    }
    setStack(newStack);
  };

  const resetOpcode = () => {
    setPcIndex(-1);
    setStack([]);
  };

  return (
    <div className="h-full w-full flex flex-col p-8">
      {/* Header & Tabs */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-eth-primary to-eth-highlight">
          The Virtual Machine
        </h2>
        <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("ARCH")}
            className={`px-3 py-2 rounded-md text-sm font-bold flex items-center transition-all ${
              activeTab === "ARCH"
                ? "bg-eth-card text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Layers size={16} className="mr-2" /> Structure
          </button>
          <button
            onClick={() => setActiveTab("OPCODES")}
            className={`px-3 py-2 rounded-md text-sm font-bold flex items-center transition-all ${
              activeTab === "OPCODES"
                ? "bg-eth-card text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Terminal size={16} className="mr-2" /> Instructions
          </button>
          <button
            onClick={() => setActiveTab("GAS")}
            className={`px-3 py-2 rounded-md text-sm font-bold flex items-center transition-all ${
              activeTab === "GAS"
                ? "bg-eth-card text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Fuel size={16} className="mr-2" /> Gas
          </button>
        </div>
      </div>

      {/* CONTENT: ARCHITECTURE VIEW */}
      {activeTab === "ARCH" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full animate-fade-in">
          {/* Left: Explanation */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                The EVM is a quasi-Turing-complete state machine. It is
                stack-based, with a maximum stack depth of 1024 items.
              </p>
              <ul className="space-y-3 mt-4">
                <li className="bg-gray-800 p-3 rounded-lg border-l-4 border-red-500">
                  <strong className="text-white block">Volatile Memory</strong>
                  <span className="text-sm">
                    Linear memory array. Expands by 32 bytes. Cleared after
                    execution.
                  </span>
                </li>
                <li className="bg-gray-800 p-3 rounded-lg border-l-4 border-purple-500">
                  <strong className="text-white block">
                    Storage (Merkle Patricia Trie)
                  </strong>
                  <span className="text-sm">
                    Persistent map 2^256 -&gt; 2^256. Most expensive to write
                    (SSTORE).
                  </span>
                </li>
                <li className="bg-gray-800 p-3 rounded-lg border-l-4 border-blue-500">
                  <strong className="text-white block">Stack</strong>
                  <span className="text-sm">
                    LIFO container for opcodes. Access is free but limited depth
                    (1024).
                  </span>
                </li>
                <li className="bg-gray-800 p-3 rounded-lg border-l-4 border-gray-500">
                  <strong className="text-white block">Calldata</strong>
                  <span className="text-sm">
                    Read-only byte array containing execution input arguments.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Charts */}
          <div className="flex flex-col space-y-4">
            <div className="bg-gray-800 rounded-xl p-4 shadow-lg flex-1 min-h-[200px]">
              <h3 className="text-sm font-mono text-gray-400 mb-2 text-center">
                State Hierarchy Depth
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={STATE_DATA} layout="vertical">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#374151"
                    horizontal={false}
                  />
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={100}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: "transparent" }}
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "none",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar
                    dataKey="size"
                    fill="#627EEA"
                    radius={[0, 4, 4, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* CONTENT: OPCODES VIEW */}
      {activeTab === "OPCODES" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full animate-fade-in">
          {/* Theory */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Opcodes</h3>
              <p className="text-gray-300 text-sm">
                The EVM does not understand Solidity. It executes{" "}
                <strong>Bytecode</strong>, which is a series of 1-byte
                instructions (Opcodes).
              </p>
            </div>

            <div className="bg-eth-card border border-gray-700 p-4 rounded-lg space-y-3">
              <div className="flex items-center justify-between text-xs uppercase text-gray-500 font-bold">
                <span>Instruction</span>
                <span>Hex</span>
              </div>
              <div className="space-y-2 font-mono text-sm">
                <div className="flex justify-between border-b border-gray-700 pb-1">
                  <span className="text-blue-400">STOP</span> <span>00</span>
                </div>
                <div className="flex justify-between border-b border-gray-700 pb-1">
                  <span className="text-green-400">ADD</span> <span>01</span>
                </div>
                <div className="flex justify-between border-b border-gray-700 pb-1">
                  <span className="text-purple-400">MSTORE</span>{" "}
                  <span>52</span>
                </div>
                <div className="flex justify-between border-b border-gray-700 pb-1">
                  <span className="text-yellow-400">SSTORE</span>{" "}
                  <span>55</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-pink-400">REVERT</span> <span>FD</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 italic">
              "The EVM is a stack machine. Arguments are popped from the stack,
              and results are pushed back."
            </p>
          </div>

          {/* Visualizer */}
          <div className="lg:col-span-2 bg-gray-800 rounded-xl border border-gray-700 p-6 flex flex-col relative overflow-hidden">
            {/* Controls */}
            <div className="flex items-center justify-between mb-6 z-10">
              <div className="flex items-center space-x-4">
                <button
                  onClick={stepOpcode}
                  disabled={pcIndex >= DEMO_SCRIPT.length - 1}
                  className="flex items-center px-4 py-2 bg-eth-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-bold"
                >
                  <Play size={16} className="mr-2" /> Step
                </button>
                <button
                  onClick={resetOpcode}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
              <div className="text-sm font-mono text-gray-400">
                Goal: (5 + 3) * 2
              </div>
            </div>

            <div className="flex flex-1 space-x-8 z-10">
              {/* Code Strip */}
              <div className="flex-1 space-y-2">
                <div className="text-xs text-gray-500 uppercase mb-2 font-bold">
                  Bytecode Stream
                </div>
                {DEMO_SCRIPT.map((op, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg flex items-center justify-between font-mono transition-all duration-300 ${
                      idx === pcIndex
                        ? "bg-eth-highlight text-black scale-105 shadow-lg font-bold"
                        : idx < pcIndex
                        ? "bg-gray-700/50 text-gray-500"
                        : "bg-gray-700 text-gray-300"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xs opacity-50 w-4">
                        {op.pc.toString(16).padStart(2, "0")}
                      </span>
                      <span
                        className={
                          idx === pcIndex ? "text-black" : "text-eth-accent"
                        }
                      >
                        {op.mnemonic}
                      </span>
                      {op.operand && (
                        <span className="opacity-75">0x{op.operand}</span>
                      )}
                    </div>
                    <div className="text-xs opacity-75 hidden md:block">
                      {op.hex} {op.operand}
                    </div>
                  </div>
                ))}
              </div>

              {/* Stack Visual */}
              <div className="w-32 md:w-48 flex flex-col">
                <div className="text-xs text-gray-500 uppercase mb-2 font-bold text-center">
                  Stack (LIFO)
                </div>
                <div className="flex-1 bg-gray-900 rounded-lg border-2 border-dashed border-gray-700 flex flex-col-reverse p-2 overflow-hidden relative">
                  {stack.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-700 text-xs">
                      Empty
                    </div>
                  )}
                  {stack.map((val, i) => (
                    <div
                      key={i}
                      className="bg-eth-primary text-white font-mono font-bold p-2 rounded mb-1 text-center animate-bounce-in shadow-lg border border-blue-400"
                    >
                      0x{val.toString(16).toUpperCase().padStart(2, "0")}{" "}
                      <span className="text-[10px] opacity-70">({val})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENT: GAS MECHANICS VIEW */}
      {activeTab === "GAS" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full animate-fade-in">
          {/* Theory */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">
              The Fuel of the Network
            </h3>
            <p className="text-gray-300">
              Every opcode in the EVM has a cost. Gas solves the{" "}
              <strong>Halting Problem</strong> by ensuring execution eventually
              terminates.
            </p>

            <div className="space-y-4">
              <div className="bg-eth-card p-4 rounded-lg border border-gray-700">
                <h4 className="text-eth-accent font-bold mb-1">
                  Gas Limit (The Budget)
                </h4>
                <p className="text-sm text-gray-400">
                  The maximum amount of gas the user is willing to consume.
                  <br />{" "}
                  <span className="text-xs text-gray-500 uppercase">
                    Example: 21,000 for simple ETH transfer.
                  </span>
                </p>
              </div>

              <div className="bg-eth-card p-4 rounded-lg border border-gray-700">
                <h4 className="text-eth-highlight font-bold mb-1">
                  Gas Price (The Cost)
                </h4>
                <p className="text-sm text-gray-400">
                  Cost per unit of gas. Since EIP-1559:{" "}
                  <code>Base Fee (Burned) + Priority Fee (Tip)</code>.
                </p>
              </div>
            </div>

            <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg flex items-start space-x-3">
              <AlertTriangle className="text-red-500 shrink-0" />
              <div>
                <h4 className="text-red-400 font-bold text-sm">
                  Out of Gas (OOG) Exception
                </h4>
                <p className="text-xs text-gray-300">
                  If computation exceeds the Gas Limit: 1. State is reverted to
                  pre-transaction snapshot. 2. Fees are{" "}
                  <strong>kept by the validator</strong> (you pay for the work
                  done so far).
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Simulator */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 flex flex-col justify-center">
            <h3 className="text-lg font-bold text-white mb-6 text-center font-mono">
              Transaction Simulator
            </h3>

            <div className="space-y-8">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">
                    Gas Limit (User Setting)
                  </span>
                  <span className="text-eth-primary font-mono">{gasLimit}</span>
                </div>
                <input
                  type="range"
                  min="21000"
                  max="100000"
                  step="1000"
                  value={gasLimit}
                  onChange={(e) => {
                    setGasLimit(Number(e.target.value));
                    setSimStatus("IDLE");
                  }}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-eth-primary"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Actual Transaction Cost</span>
                  <span className="text-purple-400 font-mono">{txCost}</span>
                </div>
                <input
                  type="range"
                  min="21000"
                  max="100000"
                  step="1000"
                  value={txCost}
                  onChange={(e) => {
                    setTxCost(Number(e.target.value));
                    setSimStatus("IDLE");
                  }}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <div className="text-xs text-gray-500 mt-1 text-right">
                  Complexity:{" "}
                  {txCost > 50000
                    ? "Heavy Contract Interaction"
                    : "Simple Transfer"}
                </div>
              </div>

              <div className="flex justify-center pt-4">
                {simStatus === "IDLE" && (
                  <button
                    onClick={runSimulation}
                    className="flex items-center px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
                  >
                    <Play size={16} className="mr-2 fill-black" /> Execute Tx
                  </button>
                )}

                {simStatus === "SUCCESS" && (
                  <div className="flex flex-col items-center text-green-500 animate-bounce">
                    <CheckCircle size={48} />
                    <span className="font-bold mt-2">Success</span>
                    <span className="text-xs text-gray-400">
                      Used {txCost} of {gasLimit} limit. Refund:{" "}
                      {gasLimit - txCost}.
                    </span>
                    <button
                      onClick={() => setSimStatus("IDLE")}
                      className="mt-2 text-gray-500 hover:text-white"
                    >
                      <RefreshCw size={14} />
                    </button>
                  </div>
                )}

                {simStatus === "OOG" && (
                  <div className="flex flex-col items-center text-red-500 animate-pulse">
                    <XCircle size={48} />
                    <span className="font-bold mt-2">REVERT: Out of Gas</span>
                    <span className="text-xs text-gray-400">
                      Consumed {gasLimit}. 0 Refund.
                    </span>
                    <button
                      onClick={() => setSimStatus("IDLE")}
                      className="mt-2 text-gray-500 hover:text-white"
                    >
                      <RefreshCw size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EvmArchitecture;
