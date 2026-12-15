import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { UserProfile } from '@/contracts/api.types';

interface OnboardingGuardProps {
  user?: UserProfile | null;
  children: ReactNode;
}

export function OnboardingGuard({ user, children }: OnboardingGuardProps) {
  if (user && !user.goal) {
    return <Navigate to="/onboarding" replace />;
  }
  return <>{children}</>;
}
