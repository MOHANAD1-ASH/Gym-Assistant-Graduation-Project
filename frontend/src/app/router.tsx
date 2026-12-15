import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/shared/components/layout/AppShell';
import { ChatPage } from '@/pages/ChatPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { FoodScanPage } from '@/pages/FoodScanPage';
import { InBodyPage } from '@/pages/InBodyPage';
import { LiveTrackerPage } from '@/pages/LiveTrackerPage';
import { LoginPage } from '@/pages/LoginPage';
import { NutritionPage } from '@/pages/NutritionPage';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { WorkoutsPage } from '@/pages/WorkoutsPage';
import { RoleGuard } from './guards/RoleGuard';

const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  })),
);

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppShell>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/" element={<DashboardPage />} />
            <Route path="/nutrition" element={<NutritionPage />} />
            <Route path="/food-scan" element={<FoodScanPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/workouts" element={<WorkoutsPage />} />
            <Route path="/tracker" element={<LiveTrackerPage />} />
            <Route path="/inbody" element={<InBodyPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route
              path="/admin"
              element={
                <RoleGuard allowedRoles={['admin']} currentRole="admin">
                  <AdminDashboardPage />
                </RoleGuard>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AppShell>
    </BrowserRouter>
  );
}
