import { create } from "zustand";
import { C3_KPI_MAPPING } from "@/app/data/c3KpiMapping";

type Answer = "oui" | "partiel" | "non";

/* ---------- helpers ---------- */
const scoreValue = (a?: Answer) => {
  if (a === "oui") return 3;
  if (a === "partiel") return 2;
  return 0;
};

/* ---------- localStorage helpers ---------- */
const loadAnswers = (): Record<string, Answer> => {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem("coso_answers");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const saveAnswers = (answers: Record<string, Answer>) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("coso_answers", JSON.stringify(answers));
};

/* ---------- store interface ---------- */
interface COSOState {
  answers: Record<string, Answer>;

  setAnswer: (questionId: string, answer: Answer) => void;

  /* KPIs */
  getKPIs: () => {
    coverage: number;
    procedures: number;
    execution: number;
    segregation: number;
    itControls: number;
    backups: number;
    correctiveActions: number;
  };

  /* Scores */
  getScoreByPrinciple: (questionIds: string[]) => number;
  getPercentageByPrinciple: (questionIds: string[]) => number;
  getGlobalScore: () => number;

  getAnswerByQuestionId: (id: string) => Answer | undefined;
}

/* ---------- store ---------- */
export const useCOSOStore = create<COSOState>((set, get) => ({
  answers: loadAnswers(),

  setAnswer: (questionId, answer) =>
    set((state) => {
      const updated = {
        ...state.answers,
        [questionId]: answer,
      };

      saveAnswers(updated);

      return { answers: updated };
    }),

  /* ---------- KPIs ---------- */
  getKPIs: () => {
    const { answers } = get();

    const computeKPI = (questionIds: string[]) => {
      if (questionIds.length === 0) return 0;

      const obtained = questionIds.reduce(
        (sum, qid) => sum + scoreValue(answers[qid]),
        0
      );

      const max = questionIds.length * 3;

      return Math.round((obtained / max) * 100);
    };

    return {
      coverage: computeKPI(C3_KPI_MAPPING.coverage),
      procedures: computeKPI(C3_KPI_MAPPING.procedures),
      execution: computeKPI(C3_KPI_MAPPING.execution),
      segregation: computeKPI(C3_KPI_MAPPING.segregation),
      itControls: computeKPI(C3_KPI_MAPPING.itControls),
      backups: computeKPI(C3_KPI_MAPPING.backups),
      correctiveActions: computeKPI(C3_KPI_MAPPING.correctiveActions),
    };
  },

  /* ---------- Principle score ---------- */
  getScoreByPrinciple: (questionIds) => {
    const { answers } = get();

    return questionIds.reduce(
      (score, id) => score + scoreValue(answers[id]),
      0
    );
  },

  getPercentageByPrinciple: (questionIds) => {
    const maxScore = questionIds.length * 3;
    if (maxScore === 0) return 0;

    const score = get().getScoreByPrinciple(questionIds);
    return Math.round((score / maxScore) * 100);
  },

  /* ---------- Global score ---------- */
  getGlobalScore: () => {
    const { answers } = get();
    const totalQuestions = Object.keys(answers).length;
    if (totalQuestions === 0) return 0;

    const obtained = Object.values(answers).reduce(
      (sum, a) => sum + scoreValue(a),
      0
    );

    const max = totalQuestions * 3;

    return Math.round((obtained / max) * 100);
  },

  getAnswerByQuestionId: (id) => get().answers[id],
}));
