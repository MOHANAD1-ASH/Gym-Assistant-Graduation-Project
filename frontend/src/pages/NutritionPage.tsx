import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DashboardSidebar, type NavSectionId } from '../features/dashboard';
import {
  AddMealModal,
  CalorieTracker,
  getActiveNutritionUser,
  INITIAL_NUTRITION_MEALS,
  INITIAL_NUTRITION_NOTIFICATIONS,
  INITIAL_WATER_CURRENT_L,
  INITIAL_WATER_GOAL_L,
  Macronutrients,
  MealDetailsModal,
  MealsSection,
  NUTRITION_DAILY_TARGETS,
  NutritionHeader,
  NutritionSummary,
  RECOMMENDED_MEALS,
  RecommendedMeals,
  WaterTracker,
  type MealCategory,
  type NewMealInput,
  type NutritionMeal,
  type NutritionNotification,
  type RecommendedMeal,
} from '../features/nutrition';
import { Badge } from '../shared/components/ui/Badge';
import { useDirection } from '../shared/hooks/useDirection';
import { removeStorageItem, STORAGE_KEYS } from '../shared/utils/storage';

const NUTRITION_PAGE_STYLES = `
.nutrition-shell {
  min-height: 100svh;
  display: flex;
  background-color: var(--bg-page);
  color: var(--text-primary);
}

.nutrition-mainColumn {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.nutrition-content {
  flex: 1;
  width: 100%;
  max-width: 1360px;
  margin-inline: auto;
  padding: 1.5rem 1.75rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.nutrition-toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  background-color: var(--green-100);
  border: 1px solid rgba(31, 77, 58, 0.22);
  color: var(--green-700);
  font-size: 0.875rem;
  font-weight: 600;
  text-align: start;
}

.nutrition-toastDismiss {
  border: none;
  background: transparent;
  color: var(--green-700);
  font-size: 1.125rem;
  line-height: 1;
  font-weight: 700;
  cursor: pointer;
  padding: 0.125rem 0.375rem;
  border-radius: var(--radius-sm);
}

.nutrition-toastDismiss:hover {
  background-color: rgba(31, 77, 58, 0.12);
}

.nutrition-analyticsGrid {
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
  gap: 1.25rem;
  align-items: stretch;
}

.nutrition-footer {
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

@media (max-width: 1120px) {
  .nutrition-analyticsGrid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1023px) {
  .nutrition-content {
    padding: 1.25rem;
  }
}

@media (max-width: 639px) {
  .nutrition-content {
    padding: 1rem 0.875rem 1.75rem;
    gap: 1.25rem;
  }
}
`;

interface NutritionPageProps {
  onNavigateDashboard: () => void;
  onLogout: () => void;
}

export function NutritionPage({ onNavigateDashboard, onLogout }: NutritionPageProps) {
  const { t } = useTranslation('nutrition');
  const { locale, dir } = useDirection();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [meals, setMeals] = useState<NutritionMeal[]>(INITIAL_NUTRITION_MEALS);
  const [waterL, setWaterL] = useState<number>(INITIAL_WATER_CURRENT_L);
  const [notifications, setNotifications] = useState<NutritionNotification[]>(
    INITIAL_NUTRITION_NOTIFICATIONS,
  );

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addModalCategory, setAddModalCategory] = useState<MealCategory>('breakfast');
  const [selectedRecommendation, setSelectedRecommendation] = useState<RecommendedMeal | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const user = useMemo(() => getActiveNutritionUser(locale), [locale]);

  const totals = useMemo(
    () =>
      meals.reduce(
        (acc, meal) => {
          if (!meal.completed) return acc;
          return {
            calories: acc.calories + meal.calories,
            protein: acc.protein + meal.protein,
            carbs: acc.carbs + meal.carbs,
            fats: acc.fats + meal.fats,
          };
        },
        { calories: 0, protein: 0, carbs: 0, fats: 0 },
      ),
    [meals],
  );

  const handleSelectNav = useCallback(
    (section: NavSectionId) => {
      setMobileMenuOpen(false);
      if (section === 'nutrition') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      onNavigateDashboard();
    },
    [onNavigateDashboard],
  );

  const handleLogout = useCallback(() => {
    removeStorageItem(STORAGE_KEYS.authSession, false);
    removeStorageItem(STORAGE_KEYS.authSession, true);
    onLogout();
  }, [onLogout]);

  const handleOpenAddModal = useCallback((category: MealCategory) => {
    setAddModalCategory(category);
    setAddModalOpen(true);
  }, []);

  const handleAddMeal = useCallback(
    (input: NewMealInput) => {
      const nowTimeEn = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
      const nowTimeAr = new Intl.DateTimeFormat('ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());

      const newMeal: NutritionMeal = {
        id: `nm_custom_${Date.now()}`,
        category: input.category,
        name: { en: input.name, ar: input.name },
        items: { en: input.items, ar: input.items },
        time: { en: nowTimeEn, ar: nowTimeAr },
        calories: input.calories,
        protein: input.protein,
        carbs: input.carbs,
        fats: input.fats,
        completed: true,
      };

      setMeals((prev) => [...prev, newMeal]);
    },
    [],
  );

  const handleToggleMealComplete = useCallback((mealId: string) => {
    setMeals((prev) =>
      prev.map((meal) => (meal.id === mealId ? { ...meal, completed: !meal.completed } : meal)),
    );
  }, []);

  const handleDeleteMeal = useCallback((mealId: string) => {
    setMeals((prev) => prev.filter((meal) => meal.id !== mealId));
  }, []);

  const handleAddWater = useCallback(() => {
    setWaterL((prev) => Math.min(4, Number((prev + 0.25).toFixed(2))));
  }, []);

  const handleRemoveWater = useCallback(() => {
    setWaterL((prev) => Math.max(0, Number((prev - 0.25).toFixed(2))));
  }, []);

  const handleSetGlasses = useCallback((glasses: number) => {
    const next = Math.max(0, Math.min(16, Number((glasses * 0.25).toFixed(2))));
    setWaterL(next);
  }, []);

  const handleAddRecommendationToPlan = useCallback(
    (rec: RecommendedMeal) => {
      const meal: NutritionMeal = {
        id: `nm_rec_${Date.now()}`,
        category: rec.suggestedCategory,
        name: rec.name,
        items: rec.ingredients,
        time: {
          en: 'Planned',
          ar: 'مخططة',
        },
        calories: rec.calories,
        protein: rec.protein,
        carbs: rec.carbs,
        fats: rec.fats,
        completed: false,
        image: rec.image,
      };
      setMeals((prev) => [...prev, meal]);
      setToastMessage(
        t('recommendations.addedNotice', {
          name: rec.name[locale],
          mealType: t(`meals.types.${rec.suggestedCategory}`),
        }),
      );
    },
    [locale, t],
  );

  const handleMarkNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  return (
    <div className="nutrition-shell" dir={dir}>
      <style>{NUTRITION_PAGE_STYLES}</style>

      <DashboardSidebar
        activeSection="nutrition"
        streakDays={12}
        isOpenMobile={mobileMenuOpen}
        onSelectSection={handleSelectNav}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={handleLogout}
      />

      <div className="nutrition-mainColumn">
        <NutritionHeader
          user={user}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onMarkAllRead={handleMarkAllRead}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="nutrition-content">
          {toastMessage ? (
            <div className="nutrition-toast" role="status">
              <span>{toastMessage}</span>
              <button
                type="button"
                className="nutrition-toastDismiss"
                onClick={() => setToastMessage(null)}
                aria-label={t('addModal.closeLabel')}
              >
                ×
              </button>
            </div>
          ) : null}

          <NutritionSummary totals={totals} targets={NUTRITION_DAILY_TARGETS} />

          <section className="nutrition-analyticsGrid">
            <CalorieTracker consumed={totals.calories} goal={NUTRITION_DAILY_TARGETS.calories} />
            <Macronutrients totals={totals} targets={NUTRITION_DAILY_TARGETS} />
          </section>

          <MealsSection
            meals={meals}
            onAddMealClick={handleOpenAddModal}
            onToggleComplete={handleToggleMealComplete}
            onDeleteMeal={handleDeleteMeal}
          />

          <WaterTracker
            currentL={waterL}
            goalL={INITIAL_WATER_GOAL_L}
            onAddWater={handleAddWater}
            onRemoveWater={handleRemoveWater}
            onSetGlasses={handleSetGlasses}
          />

          <RecommendedMeals
            meals={RECOMMENDED_MEALS}
            onViewDetails={(meal) => setSelectedRecommendation(meal)}
          />

          <footer className="nutrition-footer">
            <span>{t('footer.demoNotice')}</span>
            {!user.isAuthenticated ? <Badge variant="coral">{t('demoBadge')}</Badge> : null}
          </footer>
        </main>
      </div>

      <AddMealModal
        isOpen={addModalOpen}
        defaultCategory={addModalCategory}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddMeal}
      />

      <MealDetailsModal
        meal={selectedRecommendation}
        onClose={() => setSelectedRecommendation(null)}
        onAddToPlan={handleAddRecommendationToPlan}
      />
    </div>
  );
}
