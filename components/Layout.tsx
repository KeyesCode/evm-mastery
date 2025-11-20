import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Menu, Mic2, X } from "lucide-react";
import { SLIDE_META } from "../constants";
import { SlideType } from "../types";
import { SPEAKER_SCRIPT } from "../data/presentationScript";
import IntroSlide from "./slides/IntroSlide";
import BlockchainBasics from "./slides/BlockchainBasics";
import Consensus from "./slides/Consensus";
import EvmArchitecture from "./slides/EvmArchitecture";
import Erc20Demo from "./slides/Erc20Demo";
import Erc721Demo from "./slides/Erc721Demo";
import SolidityIntro from "./slides/SolidityIntro";

const Layout: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  const currentSlide = SLIDE_META[currentIndex];

  const handleNext = () => {
    if (currentIndex < SLIDE_META.length - 1)
      setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  // Component Render Factory
  const renderSlide = (id: SlideType) => {
    switch (id) {
      case SlideType.INTRO:
        return <IntroSlide />;
      case SlideType.BLOCKCHAIN_BASICS:
        return <BlockchainBasics />;
      case SlideType.CONSENSUS:
        return <Consensus />;
      case SlideType.EVM_ARCHITECTURE:
        return <EvmArchitecture />;
      case SlideType.ERC_20:
        return <Erc20Demo />;
      case SlideType.ERC_721:
        return <Erc721Demo />;
      case SlideType.SOLIDITY_INTRO:
        return <SolidityIntro />;
      case SlideType.ERC_1155:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              ERC-1155: The Hybrid
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Multi-Token Standard: Batch operations for gas efficiency.
            </p>
            <div className="grid grid-cols-2 gap-8 max-w-2xl w-full">
              <div className="bg-gray-800 p-8 rounded-2xl border border-gray-600 opacity-50">
                <h3 className="text-xl font-bold mb-2">ERC-20</h3>
                <p>Single Asset</p>
              </div>
              <div className="bg-gray-800 p-8 rounded-2xl border border-gray-600 opacity-50">
                <h3 className="text-xl font-bold mb-2">ERC-721</h3>
                <p>Single Asset</p>
              </div>
              <div className="col-span-2 bg-gradient-to-r from-eth-primary to-purple-600 p-8 rounded-2xl shadow-xl border border-white/10 transform scale-105">
                <h3 className="text-2xl font-bold text-white mb-2">ERC-1155</h3>
                <p className="text-blue-100">
                  Manage multiple token types (Fungible & Non-Fungible) in a
                  single contract.
                </p>
                <div className="mt-4 text-xs font-mono bg-black/20 p-2 rounded inline-block">
                  safeBatchTransferFrom(...)
                </div>
              </div>
            </div>
          </div>
        );
      case SlideType.Q_AND_A:
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <h1 className="text-6xl font-bold text-white">Q & A</h1>
            <p className="text-2xl text-gray-400">Thank you for your time.</p>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 max-w-lg text-center">
              <p className="text-gray-300">
                This presentation was built with{" "}
                <strong>React, and TypeScript</strong>.
              </p>
            </div>
          </div>
        );
      default:
        return <div>Select a slide</div>;
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-900 text-white flex flex-col relative overflow-hidden">
      {/* Progress Bar */}
      <div className="h-1 bg-gray-800 w-full">
        <div
          className="h-full bg-eth-primary transition-all duration-500 ease-out"
          style={{
            width: `${((currentIndex + 1) / SLIDE_META.length) * 100}%`,
          }}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative z-10">
        {renderSlide(currentSlide.id)}
      </main>

      {/* Speaker Notes Overlay */}
      {showNotes && (
        <div className="absolute top-6 left-6 z-50 w-80 bg-black/80 backdrop-blur-md border border-gray-600 rounded-xl shadow-2xl p-4 animate-fade-in text-left">
          <div className="flex justify-between items-center mb-3 border-b border-gray-700 pb-2">
            <span className="text-xs font-bold text-eth-highlight uppercase tracking-wider flex items-center">
              <Mic2 size={12} className="mr-2" /> Speaker Notes
            </span>
            <button
              onClick={() => setShowNotes(false)}
              className="text-gray-400 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
          <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar">
            {SPEAKER_SCRIPT[currentSlide.id]?.map((point, idx) => (
              <p
                key={idx}
                className="text-sm text-gray-200 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: point.replace(
                    /\*\*(.*?)\*\*/g,
                    '<strong class="text-eth-primary">$1</strong>'
                  ),
                }}
              />
            )) || (
              <p className="text-sm text-gray-500 italic">
                No notes for this slide.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-end z-20 pointer-events-none">
        {/* Slide Info & Menu */}
        <div className="flex items-end space-x-4 pointer-events-auto">
          <div className="flex flex-col">
            <div className="flex space-x-3 mb-2">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                title="Slide Index"
              >
                <Menu size={20} />
              </button>
              <button
                onClick={() => setShowNotes(!showNotes)}
                className={`flex items-center space-x-2 transition-colors ${
                  showNotes
                    ? "text-eth-highlight"
                    : "text-gray-400 hover:text-white"
                }`}
                title="Speaker Notes"
              >
                <Mic2 size={20} />
              </button>
            </div>

            {isMenuOpen && (
              <div className="absolute bottom-20 left-6 bg-gray-800 border border-gray-700 rounded-xl p-2 shadow-2xl w-64 animate-fade-in-up">
                {SLIDE_META.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm mb-1 flex items-center space-x-2 ${
                      currentIndex === idx
                        ? "bg-eth-primary text-white"
                        : "text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    <slide.icon size={14} />
                    <span>{slide.title}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="text-3xl font-bold text-gray-700 select-none">
              {String(currentIndex + 1).padStart(2, "0")}
            </div>
          </div>
        </div>

        {/* Next/Prev Buttons */}
        <div className="flex space-x-4 pointer-events-auto">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all border border-gray-700"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === SLIDE_META.length - 1}
            className="p-3 rounded-full bg-eth-primary hover:bg-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-900/20"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-eth-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-eth-accent/5 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
};

export default Layout;
