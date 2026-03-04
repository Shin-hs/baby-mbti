export type MbtiDimension = 'EI' | 'SN' | 'TF' | 'JP';
export type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type MbtiType = string;

export interface QuestionOption {
  text: string;
  emoji: string;
  value: MbtiLetter;
}

export interface Question {
  id: number;
  dimension: MbtiDimension;
  text: string;
  optionA: QuestionOption;
  optionB: QuestionOption;
}

export interface Answer {
  questionId: number;
  selected: 'A' | 'B';
  value: MbtiLetter;
}

export interface MbtiScore {
  E: number; I: number;
  S: number; N: number;
  T: number; F: number;
  J: number; P: number;
}

export interface ParentingTips {
  playStyle: string;
  stressRelief: string;
  communicationTip: string;
}

export interface MbtiResult {
  type: MbtiType;
  emoji: string;
  nickname: string;
  summary: string;
  description: string;
  traits: {
    E_or_I: string;
    S_or_N: string;
    T_or_F: string;
    J_or_P: string;
  };
  parentingTips: ParentingTips;
  affiliateKeywords: string[];
}
