import { create } from "zustand";

type Answer = "oui" | "partiel" | "non";

interface COSOState {
  answers: Record<string, Answer>;
  setAnswer: (questionId: string, answer: Answer) => void;
}

export const useCOSOStore = create<COSOState>((set) => ({
  answers: {},
  setAnswer: (questionId, answer) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: answer,
      },
    })),
}));
