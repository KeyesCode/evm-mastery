import { SlideType } from "./types";
import { 
  Box, 
  Layers, 
  Cpu, 
  FileCode, 
  Coins, 
  Image as ImageIcon, 
  Library,
  HelpCircle,
  Network
} from 'lucide-react';

export const SOLIDITY_SNIPPET_ERC20 = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract TechInterviewToken is ERC20 {
    constructor() ERC20("InterviewToken", "INT") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

    function mint(address to, uint256 amount) public {
        _mint(to, amount);
    }
}`;

export const SLIDE_META = [
  { id: SlideType.INTRO, title: "EVM Architecture", icon: Box },
  { id: SlideType.BLOCKCHAIN_BASICS, title: "Blockchain 101", icon: Layers },
  { id: SlideType.CONSENSUS, title: "PoW vs PoS", icon: Network },
  { id: SlideType.EVM_ARCHITECTURE, title: "The EVM", icon: Cpu },
  { id: SlideType.SOLIDITY_INTRO, title: "Smart Contracts", icon: FileCode },
  { id: SlideType.ERC_20, title: "ERC-20", icon: Coins },
  { id: SlideType.ERC_721, title: "ERC-721", icon: ImageIcon },
  { id: SlideType.ERC_1155, title: "ERC-1155", icon: Library },
  { id: SlideType.Q_AND_A, title: "Interactive Q&A", icon: HelpCircle },
];

export const DEMO_WALLETS = [
  { address: '0x71C...9A2', name: 'Alice', balance: 1000 },
  { address: '0x82D...1B3', name: 'Bob', balance: 500 },
  { address: '0x93E...2C4', name: 'Charlie', balance: 0 },
];