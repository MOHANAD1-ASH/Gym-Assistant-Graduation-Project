export type RepPhase = 'start' | 'eccentric' | 'concentric';

export interface RepTrackerState {
  phase: RepPhase;
  reps: number;
  repAccuracies: number[];
  mistakes: string[];
}

export function createInitialRepState(): RepTrackerState {
  return {
    phase: 'start',
    reps: 0,
    repAccuracies: [],
    mistakes: [],
  };
}
