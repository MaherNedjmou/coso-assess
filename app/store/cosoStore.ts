import { create } from "zustand";

type Answer = "oui" | "partiel" | "non";

interface COSOState {
  answers: Record<string, Answer>;
  setAnswer: (questionId: string, answer: Answer) => void;

  getKPIs: () => {
    coverage: number;
    executed: number;
    partiallyExecuted: number;
    notExecuted: number;
  };

  getScoreByPrinciple: (questionIds: string[]) => number;
  getPercentageByPrinciple: (questionIds: string[]) => number;
  getGlobalScore: () => number;

  getAnswerByQuestionId: (id: string) => Answer | undefined;
}

export const useCOSOStore = create<COSOState>((set, get) => ({
  answers: {},

  setAnswer: (questionId, answer) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: answer,
      },
    })),

  getKPIs: () => {
    const { answers } = get();
    const total = Object.keys(answers).length || 1;

    const oui = Object.values(answers).filter(a => a === "oui").length;
    const partiel = Object.values(answers).filter(a => a === "partiel").length;
    const non = Object.values(answers).filter(a => a === "non").length;

    return {
      coverage: Math.round(((oui + partiel) / total) * 100),
      executed: Math.round((oui / total) * 100),
      partiallyExecuted: Math.round((partiel / total) * 100),
      notExecuted: Math.round((non / total) * 100),
    };
  },

  getScoreByPrinciple: (questionIds) => {
    const { answers } = get();
    return questionIds.reduce((score, id) => {
      if (answers[id] === "oui") return score + 2;
      if (answers[id] === "partiel") return score + 1;
      return score;
    }, 0);
  },

  getPercentageByPrinciple: (questionIds) => {
    const maxScore = questionIds.length * 2;
    const score = get().getScoreByPrinciple(questionIds);
    return Math.round((score / maxScore) * 100);
  },

  getGlobalScore: () => {
    const { answers } = get();
    const maxScore = Object.keys(answers).length * 2;
    if (maxScore === 0) return 0;

    const score = Object.values(answers).reduce((sum, a) => {
      if (a === "oui") return sum + 2;
      if (a === "partiel") return sum + 1;
      return sum;
    }, 0);

    return Math.round((score / maxScore) * 100);
  },

  getAnswerByQuestionId: (id: string) => {
    return get().answers[id];
  },

}));
