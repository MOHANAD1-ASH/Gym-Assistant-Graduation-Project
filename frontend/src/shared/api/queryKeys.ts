export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  inbody: {
    all: ['inbody'] as const,
    latest: ['inbody', 'latest'] as const,
  },
  nutrition: {
    target: ['nutrition', 'target'] as const,
    meals: (date: string) => ['nutrition', 'meals', date] as const,
    plan: ['nutrition', 'plan'] as const,
  },
  workouts: {
    activePlan: ['workouts', 'activePlan'] as const,
    sessions: ['workouts', 'sessions'] as const,
  },
  chatbot: {
    conversations: ['chatbot', 'conversations'] as const,
    messages: (id: string) => ['chatbot', 'messages', id] as const,
  },
  gamification: {
    streaks: ['gamification', 'streaks'] as const,
    points: ['gamification', 'points'] as const,
  },
  notifications: {
    inbox: ['notifications', 'inbox'] as const,
    preferences: ['notifications', 'preferences'] as const,
  },
} as const;
