import { create } from "zustand";

type KPIKey =
  | "coverage"
  | "procedures"
  | "execution"
  | "segregation"
  | "itControls"
  | "backups"
  | "correctiveActions";

interface KPIValue {
  numerator: number;
  denominator: number;
}

interface KPIState {
  kpis: Record<KPIKey, KPIValue>;

  setKPIValue: (
    key: KPIKey,
    field: "numerator" | "denominator",
    value: number
  ) => void;

  calculateKPI: (key: KPIKey) => number;
}

export const useC3KPIStore = create<KPIState>((set, get) => ({
  kpis: {
    coverage: { numerator: 0, denominator: 0 },
    procedures: { numerator: 0, denominator: 0 },
    execution: { numerator: 0, denominator: 0 },
    segregation: { numerator: 0, denominator: 0 },
    itControls: { numerator: 0, denominator: 0 },
    backups: { numerator: 0, denominator: 0 },
    correctiveActions: { numerator: 0, denominator: 0 },
  },

  setKPIValue: (key, field, value) =>
    set((state) => ({
      kpis: {
        ...state.kpis,
        [key]: {
          ...state.kpis[key],
          [field]: value,
        },
      },
    })),

  calculateKPI: (key) => {
    const { numerator, denominator } = get().kpis[key];
    if (denominator === 0) return 0;
    return Math.round((numerator / denominator) * 100);
  },
}));
