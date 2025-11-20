import React from 'react';

export enum SlideType {
  INTRO = 'INTRO',
  BLOCKCHAIN_BASICS = 'BLOCKCHAIN_BASICS',
  CONSENSUS = 'CONSENSUS',
  EVM_ARCHITECTURE = 'EVM_ARCHITECTURE',
  SOLIDITY_INTRO = 'SOLIDITY_INTRO',
  ERC_20 = 'ERC_20',
  ERC_721 = 'ERC_721',
  ERC_1155 = 'ERC_1155',
  Q_AND_A = 'Q_AND_A'
}

export interface SlideConfig {
  id: SlideType;
  title: string;
  subtitle: string;
  component: React.FC<any>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface TokenTransaction {
  from: string;
  to: string;
  amount: number;
  hash: string;
}

export interface BlockData {
  hash: string;
  prevHash: string;
  nonce: number;
  transactions: number;
}