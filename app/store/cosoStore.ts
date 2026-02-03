import { create } from "zustand";

type Answer = "oui" | "partiel" | "non";

interface KPIValue {
  numerator: number;
  denominator: number;
}

interface COSOState {
  /* QCM */
  answers: Record<string, Answer>;
  setAnswer: (questionId: string, answer: Answer) => void;

  /* KPIs */
  kpis: Record<string, KPIValue>;
  setKPIValue: (
    key: keyof COSOState["kpis"],
    field: "numerator" | "denominator",
    value: number
  ) => void;

  getKPIResult: (key: keyof COSOState["kpis"]) => number;

  /* Scores */
  getPercentageByPrinciple: (questionIds: string[]) => number;
  getGlobalKPIScore: () => number;

  getGlobalScore: () => number;
  getAnswerByQuestionId: (id: string) => Answer | undefined;
}

const emptyKPI: KPIValue = { numerator: 0, denominator: 0 };

// Helper functions to persist to localStorage
const saveAnswers = (answers: Record<string, Answer>) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("coso_answers", JSON.stringify(answers));
  }
};

const saveKPIs = (kpis: Record<string, KPIValue>) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("coso_kpis", JSON.stringify(kpis));
  }
};

const loadAnswers = (): Record<string, Answer> => {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem("coso_answers");
  return stored ? JSON.parse(stored) : {};
};

const loadKPIs = (): Record<string, KPIValue> => {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem("coso_kpis");
  return stored ? JSON.parse(stored) : {
    coverage: { ...emptyKPI },
    procedures: { ...emptyKPI },
    execution: { ...emptyKPI },
    segregation: { ...emptyKPI },
    itControls: { ...emptyKPI },
    backups: { ...emptyKPI },
    correctiveActions: { ...emptyKPI },
  };
};

const scoreValue = (a?: Answer) => (a === "oui" ? 3 : a === "partiel" ? 2 : 0);

export const useCOSOStore = create<COSOState>((set, get) => ({
  answers: loadAnswers(),
  setAnswer: (questionId, answer) => {
    set((state) => {
      const updated = { ...state.answers, [questionId]: answer };
      saveAnswers(updated);
      return { answers: updated };
    });
  },

  kpis: loadKPIs(),
  setKPIValue: (key, field, value) => {
    set((state) => {
      const updated = {
        ...state.kpis,
        [key]: {
          ...state.kpis[key],
          [field]: value,
        },
      };
      saveKPIs(updated);
      return { kpis: updated };
    });
  },

  getGlobalScore: () => {
    const answers = Object.values(get().answers);
    if (answers.length === 0) return 0;
    const obtained = answers.reduce((sum, a) => sum + scoreValue(a), 0);
    return Math.round((obtained / (answers.length * 3)) * 100);
  },

    getPercentageByPrinciple: (questionIds) => {
    if (questionIds.length === 0) return 0;

    const obtained = questionIds.reduce(
      (sum, id) => sum + scoreValue(get().answers[id]),
      0
    );

    const max = questionIds.length * 3;
    return Math.round((obtained / max) * 100);
  },

    getKPIResult: (key) => {
    const { numerator, denominator } = get().kpis[key];
    if (denominator === 0) return 0;
    return Math.round((numerator / denominator) * 100);
  },

  getGlobalKPIScore: () => {
    const { kpis } = get();

    const values = Object.values(kpis)
      .map(k => (k.denominator > 0 ? (k.numerator / k.denominator) * 100 : null))
      .filter((v): v is number => v !== null);

    if (values.length === 0) return 0;

    const avg =
      values.reduce((sum, v) => sum + v, 0) / values.length;

    return Math.round(avg);
  },

  getAnswerByQuestionId: (id) => get().answers[id],
}));
