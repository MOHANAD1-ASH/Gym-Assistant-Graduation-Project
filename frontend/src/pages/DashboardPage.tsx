import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AiAssistantCard,
  AiAssistantPanel,
  DashboardSidebar,
  DashboardTopbar,
  getActiveDashboardUser,
  HealthOverviewGrid,
  INITIAL_DAILY_MEALS,
  INITIAL_HEALTH_METRICS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TODAY_WORKOUT,
  NUTRITION_TARGETS,
  NutritionSummaryCard,
  TodayWorkoutCard,
  WEEKLY_ACTIVITY_DATA,
  WEEKLY_ACTIVITY_GOALS,
  WeeklyActivityChart,
  WelcomeBanner,
  type AssistantLiveContext,
  type DailyMeal,
  type DashboardNotification,
  type HealthMetrics,
  type NavSectionId,
  type TodayWorkout,
  type WorkoutStatus,
} from '../features/dashboard';
import { Badge } from '../shared/components/ui/Badge';
import { useDirection } from '../shared/hooks/useDirection';
import { removeStorageItem, STORAGE_KEYS } from '../shared/utils/storage';

const DASHBOARD_PAGE_STYLES = `
.dashboard-shell {
  min-height: 100svh;
  display: flex;
  background:
    radial-gradient(circle at 86% 6%, rgba(31, 77, 58, 0.06), transparent 34%),
    radial-gradient(circle at 12% 94%, rgba(224, 109, 83, 0.06), transparent 36%),
    var(--bg-page);
  color: var(--text-primary);
}

.dashboard-mainColumn {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.dashboard-content {
  flex: 1;
  width: 100%;
  max-width: 1360px;
  margin-inline: auto;
  padding: 1.5rem 1.75rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.dashboard-noticeBanner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  background-color: var(--green-100);
  border: 1px solid rgba(31, 77, 58, 0.22);
  color: var(--green-700);
  font-size: 0.84375rem;
  font-weight: 500;
  text-align: start;
}

.dashboard-noticeDismiss {
  border: none;
  background: transparent;
  color: var(--green-700);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.dashboard-noticeDismiss:hover {
  background-color: rgba(31, 77, 58, 0.12);
}

.dashboard-primaryGrid {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;
}

.dashboard-secondaryGrid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.9fr);
  gap: 1.25rem;
  align-items: stretch;
}

.dashboard-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-default);
  font-size: 0.78125rem;
  color: var(--brown-500);
  text-align: start;
}

@media (max-width: 1180px) {
  .dashboard-primaryGrid,
  .dashboard-secondaryGrid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1023px) {
  .dashboard-content {
    padding: 1.25rem;
  }
}

@media (max-width: 639px) {
  .dashboard-content {
    padding: 1rem 0.875rem 1.75rem;
    gap: 1.25rem;
  }
}
`;

interface DashboardPageProps {
  onLogout: () => void;
}

export function DashboardPage({ onLogout }: DashboardPageProps) {
  const { t } = useTranslation('dashboard');
  const { locale, dir } = useDirection();

  const [activeSection, setActiveSection] = useState<NavSectionId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsNoticeOpen, setSettingsNoticeOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [metrics, setMetrics] = useState<HealthMetrics>(INITIAL_HEALTH_METRICS);
  const [workout, setWorkout] = useState<TodayWorkout>(INITIAL_TODAY_WORKOUT);
  const [showExercises, setShowExercises] = useState(true);
  const [meals, setMeals] = useState<DailyMeal[]>(INITIAL_DAILY_MEALS);
  const [notifications, setNotifications] =
    useState<DashboardNotification[]>(INITIAL_NOTIFICATIONS);

  const user = useMemo(
    () =>
      getActiveDashboardUser(locale, {
        fullName: t('demoUser.fullName'),
        firstName: t('demoUser.firstName'),
        email: t('demoUser.email'),
      }),
    [locale, t],
  );

  const workoutStats = useMemo(() => {
    const total = workout.exercises.length;
    const done = workout.exercises.filter((ex) => ex.completed).length;
    const status: WorkoutStatus =
      done === 0 ? 'not_started' : done >= total ? 'completed' : 'in_progress';
    return { done, total, status };
  }, [workout.exercises]);

  const nutritionTotals = useMemo(
    () =>
      meals.reduce(
        (acc, meal) => {
          if (!meal.logged) return acc;
          return {
            calories: acc.calories + meal.calories,
            proteinG: acc.proteinG + meal.proteinG,
          };
        },
        { calories: 0, proteinG: 0 },
      ),
    [meals],
  );

  const assistantContext: AssistantLiveContext = useMemo(
    () => ({
      userName: user.firstName,
      calories: nutritionTotals.calories,
      calorieTarget: NUTRITION_TARGETS.calories,
      remainingCalories: NUTRITION_TARGETS.calories - nutritionTotals.calories,
      remainingProtein: NUTRITION_TARGETS.proteinG - nutritionTotals.proteinG,
      water: metrics.waterCurrentL,
      waterTarget: metrics.waterTargetL,
      remainingWater: Number((metrics.waterTargetL - metrics.waterCurrentL).toFixed(2)),
      steps: metrics.stepsCurrent,
      stepsTarget: metrics.stepsTarget,
      workoutDone: workoutStats.done,
      workoutTotal: workoutStats.total,
    }),
    [user.firstName, nutritionTotals, metrics, workoutStats],
  );

  const scrollToElement = useCallback((elementId: string) => {
    const element = document.getElementById(elementId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectSection = useCallback(
    (section: NavSectionId) => {
      setMobileMenuOpen(false);

      if (section === 'assistant') {
        setAssistantOpen(true);
        return;
      }

      if (section === 'settings') {
        setActiveSection('settings');
        setSettingsNoticeOpen(true);
        return;
      }

      setActiveSection(section);
      setSettingsNoticeOpen(false);

      if (section === 'overview') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (section === 'workouts') {
        scrollToElement('section-workouts');
      } else if (section === 'nutrition') {
        scrollToElement('section-nutrition');
      } else if (section === 'progress') {
        scrollToElement('section-progress');
      }
    },
    [scrollToElement],
  );

  const handleAdjustWater = useCallback((deltaL: number) => {
    setMetrics((prev) => ({
      ...prev,
      waterCurrentL: Math.max(0, Math.min(4, Number((prev.waterCurrentL + deltaL).toFixed(2)))),
    }));
  }, []);

  const handleAddSteps = useCallback((deltaSteps: number) => {
    setMetrics((prev) => ({
      ...prev,
      stepsCurrent: Math.min(30000, prev.stepsCurrent + deltaSteps),
    }));
  }, []);

  const handleToggleExercise = useCallback((exerciseId: string) => {
    setWorkout((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) =>
        ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex,
      ),
    }));
  }, []);

  const handleStartOrAdvanceWorkout = useCallback(() => {
    setShowExercises(true);
    setWorkout((prev) => {
      const nextIndex = prev.exercises.findIndex((ex) => !ex.completed);
      if (nextIndex === -1) return prev;
      return {
        ...prev,
        exercises: prev.exercises.map((ex, idx) =>
          idx === nextIndex ? { ...ex, completed: true } : ex,
        ),
      };
    });
  }, []);

  const handleResetWorkout = useCallback(() => {
    setWorkout((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) => ({ ...ex, completed: false })),
    }));
  }, []);

  const handleWelcomeCta = useCallback(() => {
    setActiveSection('workouts');
    setShowExercises(true);
    scrollToElement('section-workouts');
    if (workoutStats.status === 'not_started') {
      handleStartOrAdvanceWorkout();
    }
  }, [handleStartOrAdvanceWorkout, scrollToElement, workoutStats.status]);

  const handleToggleMealLogged = useCallback((mealId: string) => {
    setMeals((prev) =>
      prev.map((meal) => (meal.id === mealId ? { ...meal, logged: !meal.logged } : meal)),
    );
  }, []);

  const handleMarkNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }, []);

  const handleMarkAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  const handleLogout = useCallback(() => {
    removeStorageItem(STORAGE_KEYS.authSession, false);
    removeStorageItem(STORAGE_KEYS.authSession, true);
    onLogout();
  }, [onLogout]);

  return (
    <div className="dashboard-shell" dir={dir}>
      <style>{DASHBOARD_PAGE_STYLES}</style>
      <DashboardSidebar
        activeSection={activeSection}
        streakDays={metrics.streakDays}
        isOpenMobile={mobileMenuOpen}
        onSelectSection={handleSelectSection}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={handleLogout}
      />

      <div className="dashboard-mainColumn">
        <DashboardTopbar
          user={user}
          exercises={workout.exercises}
          meals={meals}
          notifications={notifications}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNavigateSection={handleSelectSection}
          onMarkNotificationRead={handleMarkNotificationRead}
          onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="dashboard-content">
          {settingsNoticeOpen ? (
            <div className="dashboard-noticeBanner" role="status">
              <span>{t('nav.settingsNotice')}</span>
              <button
                type="button"
                className="dashboard-noticeDismiss"
                onClick={() => setSettingsNoticeOpen(false)}
                aria-label={t('nav.closeMenuLabel')}
              >
                ×
              </button>
            </div>
          ) : null}

          <WelcomeBanner
            firstName={user.firstName}
            readinessScore={metrics.readinessScore}
            streakDays={metrics.streakDays}
            workoutStatus={workoutStats.status}
            onStartWorkoutCta={handleWelcomeCta}
          />

          <HealthOverviewGrid
            metrics={metrics}
            caloriesConsumed={nutritionTotals.calories}
            onAdjustWater={handleAdjustWater}
            onAddSteps={handleAddSteps}
          />

          <section className="dashboard-primaryGrid">
            <TodayWorkoutCard
              workout={workout}
              status={workoutStats.status}
              showExercises={showExercises}
              onToggleShowExercises={() => setShowExercises((prev) => !prev)}
              onToggleExercise={handleToggleExercise}
              onStartOrAdvance={handleStartOrAdvanceWorkout}
              onResetWorkout={handleResetWorkout}
            />

            <NutritionSummaryCard
              meals={meals}
              targets={NUTRITION_TARGETS}
              onToggleMealLogged={handleToggleMealLogged}
            />
          </section>

          <section className="dashboard-secondaryGrid">
            <WeeklyActivityChart data={WEEKLY_ACTIVITY_DATA} goals={WEEKLY_ACTIVITY_GOALS} />

            <AiAssistantCard
              remainingCalories={NUTRITION_TARGETS.calories - nutritionTotals.calories}
              remainingWaterL={metrics.waterTargetL - metrics.waterCurrentL}
              onOpenPanel={() => setAssistantOpen(true)}
            />
          </section>

          <footer className="dashboard-footer">
            <span>{t('footer.demoNotice')}</span>
            {!user.isAuthenticated ? <Badge variant="coral">{t('demoBadge')}</Badge> : null}
          </footer>
        </main>
      </div>

      <AiAssistantPanel
        isOpen={assistantOpen}
        context={assistantContext}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
}
