import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { UserProfile } from '@/contracts/api.types';

interface ConsentGuardProps {
  user?: UserProfile | null;
  children: ReactNode;
}

/**
 * FR-7: Requires medical disclaimer acceptance before generating or viewing plans.
 */
export function ConsentGuard({ user, children }: ConsentGuardProps) {
  if (user && !user.disclaimerAcceptedAt) {
    return <Navigate to="/onboarding" replace />;
  }
  return <>{children}</>;
}
