import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { UserRole } from '@/contracts/api.types';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  currentRole?: UserRole;
  children: ReactNode;
}

/**
 * NFR-8: Role-based access control (user, admin).
 */
export function RoleGuard({
  allowedRoles,
  currentRole = 'user',
  children,
}: RoleGuardProps) {
  if (!allowedRoles.includes(currentRole)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}
