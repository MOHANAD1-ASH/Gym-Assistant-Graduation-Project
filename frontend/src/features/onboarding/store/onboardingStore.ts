import { create } from 'zustand';
import type { OnboardingDraft } from '../schemas/onboarding.schema';

interface OnboardingState {
  step: number;
  draft: Partial<OnboardingDraft>;
  setStep: (step: number) => void;
  updateDraft: (patch: Partial<OnboardingDraft>) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 0,
  draft: { conditionIds: [], availableWorkoutDays: [] },
  setStep: (step) => set({ step }),
  updateDraft: (patch) =>
    set((state) => ({ draft: { ...state.draft, ...patch } })),
  reset: () => set({ step: 0, draft: { conditionIds: [], availableWorkoutDays: [] } }),
}));
