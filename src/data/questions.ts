import { Question } from '@/types';

const allQuestions: Question[] = [
  // E/I questions (1-4)
  {
    id: 1,
    dimension: 'EI',
    text: '놀이터나 키즈카페에 가면 우리 아이는?',
    optionA: { text: '먼저 아이들에게 다가간다', emoji: '🏃', value: 'E' },
    optionB: { text: '엄마 곁에서 지켜본다', emoji: '🤗', value: 'I' },
  },
  {
    id: 2,
    dimension: 'EI',
    text: '처음 보는 어른이 인사를 하면?',
    optionA: { text: '방긋 웃거나 쳐다본다', emoji: '😊', value: 'E' },
    optionB: { text: '엄마 품으로 파고든다', emoji: '🫣', value: 'I' },
  },
  {
    id: 3,
    dimension: 'EI',
    text: '에너지가 넘칠 때 우리 아이는?',
    optionA: { text: '밖으로 나가자고 보챈다', emoji: '🌳', value: 'E' },
    optionB: { text: '집안에서 조용히 장난감을 만진다', emoji: '🧸', value: 'I' },
  },
  {
    id: 4,
    dimension: 'EI',
    text: '가족 모임이나 친척집에 가면?',
    optionA: { text: '여기저기 돌아다니며 사람들에게 관심을 보인다', emoji: '🎉', value: 'E' },
    optionB: { text: '익숙한 사람 옆에만 붙어 있으려 한다', emoji: '🏠', value: 'I' },
  },
  // S/N questions (5-8)
  {
    id: 5,
    dimension: 'SN',
    text: '장난감을 줄 때 우리 아이는?',
    optionA: { text: '사용법대로 정석으로 논다', emoji: '📖', value: 'S' },
    optionB: { text: '엉뚱하게 자기만의 방식으로 논다', emoji: '🚀', value: 'N' },
  },
  {
    id: 6,
    dimension: 'SN',
    text: '새로운 음식을 주면?',
    optionA: { text: '입 모양이나 질감을 먼저 살핀다', emoji: '👀', value: 'S' },
    optionB: { text: '일단 입으로 가져가거나 냄새부터 맡는다', emoji: '👃', value: 'N' },
  },
  {
    id: 7,
    dimension: 'SN',
    text: '동화책을 읽어줄 때?',
    optionA: { text: '그림 속 사물을 가리키며 묻는다', emoji: '🖼️', value: 'S' },
    optionB: { text: '"그다음엔?" 하며 이야기에 몰입한다', emoji: '✨', value: 'N' },
  },
  {
    id: 8,
    dimension: 'SN',
    text: '블록이나 퍼즐을 줄 때?',
    optionA: { text: '설명서 그림대로 따라 맞추려 한다', emoji: '🧩', value: 'S' },
    optionB: { text: '자기만의 새로운 모양을 만든다', emoji: '🎨', value: 'N' },
  },
  // T/F questions (9-12)
  {
    id: 9,
    dimension: 'TF',
    text: '친구가 옆에서 울고 있으면?',
    optionA: { text: '무덤덤하게 관찰하거나 갈 길 간다', emoji: '🤔', value: 'T' },
    optionB: { text: '같이 울먹이거나 토닥이려 한다', emoji: '🥺', value: 'F' },
  },
  {
    id: 10,
    dimension: 'TF',
    text: '"안 돼"라고 단호하게 말하면?',
    optionA: { text: '왜 안 되는지 상황을 살핀다', emoji: '🧐', value: 'T' },
    optionB: { text: '서운함에 바로 눈물부터 터진다', emoji: '😢', value: 'F' },
  },
  {
    id: 11,
    dimension: 'TF',
    text: '칭찬해 줄 때 더 좋아하는 것은?',
    optionA: { text: '"우와 잘했어!" 결과 칭찬', emoji: '👏', value: 'T' },
    optionB: { text: '"우리 아기 최고!" 따뜻한 스킨십', emoji: '💕', value: 'F' },
  },
  {
    id: 12,
    dimension: 'TF',
    text: '다른 아이와 장난감이 겹치면?',
    optionA: { text: '자기 장난감을 지키며 상황을 파악한다', emoji: '🛡️', value: 'T' },
    optionB: { text: '표정을 살피며 양보하거나 속상해한다', emoji: '🥹', value: 'F' },
  },
  // J/P questions (13-16)
  {
    id: 13,
    dimension: 'JP',
    text: '낮잠이나 수유 시간이?',
    optionA: { text: '정해진 시간에 딱딱 맞는다', emoji: '⏰', value: 'J' },
    optionB: { text: '매일 조금씩 다르고 유동적이다', emoji: '🌊', value: 'P' },
  },
  {
    id: 14,
    dimension: 'JP',
    text: '외출 준비를 할 때?',
    optionA: { text: '나가자고 하면 바로 준비한다', emoji: '👟', value: 'J' },
    optionB: { text: '나가려는데 갑자기 딴짓을 한다', emoji: '🦋', value: 'P' },
  },
  {
    id: 15,
    dimension: 'JP',
    text: '장난감을 정리할 때?',
    optionA: { text: '늘 두는 자리에 두려 한다', emoji: '📦', value: 'J' },
    optionB: { text: '여기저기 흩뿌려 놓는 게 편해 보인다', emoji: '🎪', value: 'P' },
  },
  {
    id: 16,
    dimension: 'JP',
    text: '하루 일과가 갑자기 바뀌면?',
    optionA: { text: '약간 불안해하거나 예민해진다', emoji: '😟', value: 'J' },
    optionB: { text: '신나하며 새로운 상황을 즐긴다', emoji: '🎈', value: 'P' },
  },
];

// Round-robin ordering: EI, SN, TF, JP, EI, SN, TF, JP, ...
export const questions: Question[] = [
  allQuestions[0],  // EI #1
  allQuestions[4],  // SN #1
  allQuestions[8],  // TF #1
  allQuestions[12], // JP #1
  allQuestions[1],  // EI #2
  allQuestions[5],  // SN #2
  allQuestions[9],  // TF #2
  allQuestions[13], // JP #2
  allQuestions[2],  // EI #3
  allQuestions[6],  // SN #3
  allQuestions[10], // TF #3
  allQuestions[14], // JP #3
  allQuestions[3],  // EI #4
  allQuestions[7],  // SN #4
  allQuestions[11], // TF #4
  allQuestions[15], // JP #4
];

export const TOTAL_QUESTIONS = questions.length;
