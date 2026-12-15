import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { storage } from '@/shared/utils/storage';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const hasToken = Boolean(storage.getToken());
  if (!hasToken) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}
