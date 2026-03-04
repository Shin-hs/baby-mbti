import { Answer, MbtiScore, MbtiType } from '@/types';

export function calculateMbti(answers: Answer[]): MbtiType {
  const score: MbtiScore = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  answers.forEach((answer) => {
    score[answer.value]++;
  });

  const ei = score.E > score.I ? 'E' : 'I';
  const sn = score.S > score.N ? 'S' : 'N';
  const tf = score.T > score.F ? 'T' : 'F';
  const jp = score.J > score.P ? 'J' : 'P';

  return `${ei}${sn}${tf}${jp}`;
}

export function getScoreDetail(answers: Answer[]): MbtiScore {
  const score: MbtiScore = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  answers.forEach((answer) => {
    score[answer.value]++;
  });
  return score;
}
