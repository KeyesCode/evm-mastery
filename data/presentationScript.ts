import { SlideType } from "../types";

export const SPEAKER_SCRIPT: Record<SlideType, string[]> = {
  [SlideType.INTRO]: [
    "**Intro**: 'Hi, I'm Tanner Keyes. Today I'm going to take you through a technical deep dive into the Ethereum Ecosystem.'",
    "**Agenda**: 'We will start with the mental model of the blockchain, move into the guts of the EVM, and finally look at the Solidity patterns that power the tokens we use today.'",
    "**Note**: 'This presentation deck is actually a React application I built specifically for this interview using Tailwind and Lucide icons.'",
  ],
  [SlideType.BLOCKCHAIN_BASICS]: [
    "**The Ledger**: 'At its core, Ethereum is just a state machine. The blockchain is the history of valid state transitions.'",
    "**Genesis Block**: 'Point out Block #0. This is hardcoded into the client software. It has no parent.'",
    "**Immutability**: 'Explain that changing Block #1 would require re-mining Block #2, #3, etc. This chain of hashes provides the security.'",
    "**Interactive**: Click '+ Mine Block' to show how the chain grows and links together.",
  ],
  [SlideType.CONSENSUS]: [
    "**Comparison**: 'A lot of candidates confuse these. I want to be precise.'",
    "**PoW (Legacy)**: 'Select Proof of Work card. Explain that security came from real-world energy costs (Thermodynamics). It was secure but inefficient.'",
    "**PoS (Current)**: 'Select Proof of Stake card. Explain that security now comes from economic value (Capital). Validators stake 32 ETH.'",
    "**Key metric**: 'Mention the >99% energy reduction. This is why enterprises are now comfortable building on ETH.'",
  ],
  [SlideType.EVM_ARCHITECTURE]: [
    "**Architecture Tab**: 'The EVM is a stack-based machine with a depth of 1024. It uses big-endian byte ordering.'",
    "**Key Distinction**: 'Point out the difference between Storage (Permanent/Expensive) and Memory (Ephemeral/Cheap). This is the #1 source of gas optimization.'",
    "**Instructions Tab**: 'Click Instructions. Show that Solidity is just a high-level abstraction. The EVM only sees Opcodes. Click Step to show the stack pushing and popping.'",
    "**Gas Tab**: 'Click Gas. Explain the Halting Problem. We cannot know if a program loops forever, so we charge for every step. If you run out of budget (Gas Limit), the state reverts, but the miner keeps the fee.'",
  ],
  [SlideType.SOLIDITY_INTRO]: [
    "**Deep Dive**: 'Rather than reading slides, I want to look at code patterns.'",
    "**Data Locations**: 'Click this card. This is crucial for interviews. Explain why using `calldata` for arguments saves gas compared to `memory`.'",
    "**Modifiers**: 'Click this card. Explain how this enables the Checks-Effects-Interactions pattern for security.'",
    "**Events**: 'Click this card. Explain that smart contracts cannot read their own events; they are purely for off-chain indexers (like The Graph).'",
  ],
  [SlideType.ERC_20]: [
    "**Standardization**: 'ERC-20 is just an interface (IERC20). It creates fungibility.'",
    "**Mental Model**: 'Explain that tokens aren't actually 'sent' to a wallet. The contract just updates a mapping: `balanceOf[from] -= amount` and `balanceOf[to] += amount`.'",
    "**Demo**: 'Use the interactive wallet demo to show the balance updates and the Event Log emitting.'",
    "**Approval**: 'Briefly mention the `approve` and `transferFrom` pattern used by DEXs.'",
  ],
  [SlideType.ERC_721]: [
    "**Non-Fungibility**: 'Unlike ERC-20, every token here has a unique ID.'",
    "**Metadata**: 'The `tokenURI` function points to a JSON file (often on IPFS) that contains the image and traits.'",
    "**Mapping**: 'The data structure changes from `mapping(address => amount)` to `mapping(uint256 => address)`.'",
    "**Demo**: 'Click through the token IDs to show how the state reflects the owner of that specific ID.'",
  ],
  [SlideType.ERC_1155]: [
    "**The Problem**: 'ERC-20 and ERC-721 require separate contracts for each token type. This is expensive and clutters the chain.'",
    "**The Solution**: 'ERC-1155 is a Multi-Token Standard. It can hold both fungible (currencies) and non-fungible (items) in one contract.'",
    "**Batch Operations**: 'The killer feature is `safeBatchTransferFrom`. You can send 10 different items in 1 transaction, saving massive amounts of gas.'",
  ],
  [SlideType.Q_AND_A]: [
    "**Closing**: 'That covers the architecture, the consensus, and the application layer standards.'",
    "**Open Floor**: 'I am happy to dig deeper into any specific opcode, gas optimization technique, or security vulnerability (like Reentrancy) you'd like to discuss.'",
  ],
};
