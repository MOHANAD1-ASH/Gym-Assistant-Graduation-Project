# GymAssistant — Frontend Architecture & File Structure (React Web)

**Platform:** React 19 + TypeScript + Vite (Web Application)  
**Scope Alignment:** Smart Personalized Health & Fitness Application (SRS v0.1, ERD v1.2, AI Service Phase 1 Milestone 1 Contract)

---

## 1. Tech Stack & Architectural Decisions

| Concern | Choice | Rationale (Aligned to SRS & AI Contract) |
| :--- | :--- | :--- |
| **Core UI** | **React 19 + TypeScript + Vite** | Strict TypeScript types mirror the Pydantic / JSON Schema contracts exported in `contracts/ai-service/v1/`. |
| **Routing & Guards** | **React Router v7** | Enforces `ProtectedRoute`, `ConsentGuard` (medical disclaimer acceptance before generating plans, FR-7), `OnboardingGuard`, and `RoleGuard` (`user` / `admin`, NFR-8). |
| **Server State & Offline Sync** | **TanStack Query + IndexedDB Persister** | Keeps `WorkoutPlan`, `WorkoutDay`, and `NutritionTarget` viewable offline in the browser and syncs queued logs when back online (NFR-13). |
| **Client / Session State** | **Zustand** | Lightweight stores for the multi-step onboarding wizard draft, active live workout/pose session, and UI preferences. |
| **Forms & Validation** | **React Hook Form + Zod** | Enforces canonical units (`kg`, `cm`, `kcal`, `0–100%`) and surfaces `ValidationReport` field issues for explicit user confirmation. |
| **i18n & RTL Layout** | **react-i18next + CSS Logical Properties** | Full Arabic and English support with dynamic `dir="rtl"` / `dir="ltr"` switching (NFR-10) matching `NameEn` / `NameAr` ERD fields. |
| **On-Device Pose Tracking** | **MediaPipe Pose (`@mediapipe/tasks-vision`) in a Web Worker** | Uses browser `getUserMedia` + Web Worker to process video strictly client-side (NFR-7) for `< 200 ms` feedback latency (NFR-1) across 3–5 MVP exercises (FR-24). |
| **Styling** | **CSS Design Tokens (`tokens.css`) + Tailwind CSS / CSS Modules** | Built around the Forest Green, Cream, Dark Brown, and Coral palette using logical CSS properties (`margin-inline`, `padding-inline`). |

---

## 2. Layered Dependency Architecture

Use a **unidirectional 4-layer rule** so domain modules stay decoupled, clean, and easy to scale:

```text
  app/ (Boot, Providers, Router, Route Guards)
   │
   ▼
  pages/ (Thin lazy-loaded route entry points)
   │
   ▼
  features/ (Isolated domain modules mapped to SRS & ERD)
   │
   ▼
  shared/ (UI kit, HTTP client, Query cache, i18n, browser helpers, utils)
```

### Key Rules
- `features/*` must **never** import internals from another `features/*` folder. Cross-feature updates flow through TanStack Query cache keys (`shared/api/queryKeys.ts`) or page-level composition.
- `pages/*` stay thin: compose feature components, read route params, and wire page layout.

---

## 3. Complete Directory & File Architecture

```text
gym-assistant/
├── README.md
├── index.html                        # Root HTML (dynamic lang & dir updated by useDirection)
├── package.json
├── vite.config.ts
├── tsconfig.json
│
└── src/
    ├── main.tsx
    │
    ├── app/
    │   ├── App.tsx                   # Root shell (ErrorBoundary, RTL/dir sync)
    │   ├── providers.tsx             # QueryClient + IndexedDB persister, i18n, AuthProvider
    │   ├── router.tsx                # Route table & lazy-loaded pages
    │   └── guards/
    │       ├── ProtectedRoute.tsx    # Requires authenticated User session
    │       ├── ConsentGuard.tsx      # Blocks plans until medical disclaimer accepted (FR-7)
    │       ├── OnboardingGuard.tsx   # Redirects incomplete profiles to /onboarding
    │       └── RoleGuard.tsx         # Role-based access control: user | admin (NFR-8)
    │
    ├── styles/
    │   ├── tokens.css                # :root palette (Forest Green, Cream, Dark Brown, Coral)
    │   ├── rtl.css                   # Direction-aware rules & Arabic/English typography
    │   └── global.css                # Base resets using --cream-100 & --brown-900
    │
    ├── contracts/                    # Synced from Backend / AI Service JSON Schemas (v1)
    │   ├── ai-validation.types.ts    # ObservedValue, ValidationReport, status enums, issues[]
    │   └── api.types.ts              # DTOs mapped to HealthApp_ERDv1.2 entities
    │
    ├── shared/
    │   ├── api/
    │   │   ├── httpClient.ts         # Fetch/Axios client with JWT attach, refresh, and AbortController
    │   │   ├── queryClient.ts        # TanStack Query client + IndexedDB offline persistence
    │   │   └── queryKeys.ts          # Typed cache keys (user, plans, targets, meals, streaks)
    │   ├── components/
    │   │   ├── ui/                   # Button, Card, Input, Select, Modal, ProgressRing, Badge, Toast
    │   │   ├── layout/               # AppShell, Navbar / BottomNav (responsive), Sidebar (Admin), PageHeader
    │   │   ├── ValidationIssueBanner.tsx # Surfaces AI ValidationReport issues for user confirmation
    │   │   └── ConfidenceBadge.tsx   # Food/OCR confidence indicator (FR-28)
    │   ├── hooks/
    │   │   ├── useDirection.ts       # Syncs <html dir="rtl|ltr" lang="ar|en">
    │   │   ├── useOnlineStatus.ts    # Browser navigator.onLine listener + queued-sync trigger
    │   │   └── useDebounce.ts
    │   ├── i18n/
    │   │   ├── index.ts
    │   │   ├── en/                   # common, auth, onboarding, nutrition, workout, chat, admin
    │   │   └── ar/                   # Arabic translations + RTL strings
    │   └── utils/
    │       ├── units.ts              # kg, cm, kcal, 0–100% body fat formatters
    │       ├── storage.ts            # Typed localStorage / sessionStorage helpers
    │       └── offlineSync.ts        # Queues offline WorkoutSession / Meal logs for reconnect
    │
    ├── workers/
    │   └── poseTracker.worker.ts     # MediaPipe Pose Landmarker running off main thread
    │
    ├── features/
    │   ├── auth/                     # FR-1, NFR-6
    │   │   ├── api/authApi.ts
    │   │   ├── components/           # LoginForm, RegisterForm, GoogleAuthButton, DisclaimerModal
    │   │   ├── hooks/useAuth.ts
    │   │   └── index.ts
    │   │
    │   ├── onboarding/               # FR-2, FR-5, FR-8 + Milestone 1 Goal & User.Level
    │   │   ├── api/onboardingApi.ts
    │   │   ├── store/onboardingStore.ts
    │   │   ├── schemas/onboarding.schema.ts
    │   │   ├── components/
    │   │   │   ├── StepBasicProfile.tsx   # BirthDate, Sex, Height, ActivityLevel, Level (beginner|trained)
    │   │   │   ├── StepGoalSetup.tsx      # goal.type + goal.target_weight_kg + goal.timeframe_weeks
    │   │   │   ├── StepMedicalFlags.tsx   # Predefined MedicalCondition list (NameEn/Ar, RequiresDoctor)
    │   │   │   ├── StepInjuries.tsx       # BodyArea + Injury notes + IsActive
    │   │   │   └── StepScheduleEquip.tsx  # AvailableWorkoutDays & equipment
    │   │   └── index.ts
    │   │
    │   ├── inbody/                   # FR-4, FR-10 + ObservedValue & ValidationReport
    │   │   ├── api/inbodyApi.ts
    │   │   ├── components/
    │   │   │   ├── InBodyUploadOCR.tsx    # Web file input / webcam capture for printed InBody report
    │   │   │   ├── InBodyManualForm.tsx   # Weight, MuscleMass, BodyFatPct, Water, MeasuredBMR, Waist/Chest/Hips
    │   │   │   ├── OcrConfirmScreen.tsx   # Mandatory confirmation screen before saving (FR-4)
    │   │   │   └── DerivedMetricsCard.tsx # Read-only BMI, LBM, FatMass from AI validation_report
    │   │   └── index.ts
    │   │
    │   ├── dashboard/                # FR-35..37
    │   │   ├── api/dashboardApi.ts
    │   │   ├── components/
    │   │   │   ├── DailyMacroSummary.tsx  # Consumed vs NutritionTarget (Calories, Protein, Carbs, Fat)
    │   │   │   ├── TodayWorkoutCard.tsx   # Quick launch to today's WorkoutDay or BodyTracker
    │   │   │   ├── WeeklyCheckInModal.tsx # Collects raw Weight + optional BodyFatPct only
    │   │   │   └── ProgressCharts.tsx     # Weight/body trends & weekly adherence report
    │   │   └── index.ts
    │   │
    │   ├── nutrition/                # FR-9..13, FR-25..29
    │   │   ├── api/nutritionApi.ts
    │   │   ├── components/
    │   │   │   ├── MealPlanView.tsx       # Daily meal distribution & allergy-safe meal suggestions
    │   │   │   ├── FoodPhotoCapture.tsx   # Browser upload/camera + < 10s estimation state (NFR-2)
    │   │   │   ├── MealReviewEditor.tsx   # Human-in-the-loop: edit Quantity/Unit/Grams, Confidence & Assumption
    │   │   │   └── DailyMealsList.tsx     # Logged meals grouped by MealType
    │   │   └── index.ts
    │   │
    │   ├── chatbot/                  # FR-30..34
    │   │   ├── api/chatApi.ts         # Conversation & ChatMessage endpoints (REST / optional WebSocket)
    │   │   ├── components/
    │   │   │   ├── ChatThread.tsx         # Bilingual AR/EN chat + clarifying question quick replies
    │   │   │   ├── LoggedMealPreview.tsx  # Inline Meal summary card linked by ConversationID
    │   │   │   └── RemainingBudgetBar.tsx # Remaining daily calories & macros
    │   │   └── index.ts
    │   │
    │   ├── workouts/                 # FR-14..18
    │   │   ├── api/workoutApi.ts
    │   │   ├── components/
    │   │   │   ├── WeeklySchedule.tsx     # WorkoutPlan status, CompletionPct, WorkoutDay tabs
    │   │   │   ├── ExerciseDetailModal.tsx# DemoURL video/animation + InstructionsEn/Ar
    │   │   │   └── SwapExerciseSheet.tsx  # Equivalent alternatives respecting Injuries/Conditions
    │   │   └── index.ts
    │   │
    │   ├── body-tracker/             # FR-19..24, NFR-1, NFR-7, NFR-14
    │   │   ├── api/sessionApi.ts      # Persists WorkoutSession summary only (never raw video)
    │   │   ├── engine/
    │   │   │   ├── angleCalculator.ts     # Joint angle checks for 3–5 MVP exercises
    │   │   │   ├── repStateMachine.ts     # Rep counter + form accuracy % per rep/set
    │   │   │   └── audioCueService.ts     # Web Speech / Web Audio cues ("knees too far forward")
    │   │   ├── hooks/usePoseSession.ts    # Manages navigator.mediaDevices.getUserMedia + Worker
    │   │   ├── components/
    │   │   │   ├── SetupGuideScreen.tsx   # Camera placement & lighting setup guide (SRS §7.7)
    │   │   │   ├── LiveCameraCanvas.tsx   # Video + skeleton overlay + live rep/accuracy HUD
    │   │   │   └── PostWorkoutSummary.tsx # TotalReps, AvgFormAccuracy, CommonMistakes
    │   │   └── index.ts
    │   │
    │   ├── gamification/             # FR-38..39
    │   │   ├── api/gamificationApi.ts
    │   │   ├── components/
    │   │   │   ├── StreakBanner.tsx       # UserStreak (CurrentCount, LongestCount)
    │   │   │   └── PointsHistoryList.tsx  # PointsTransaction ledger (adherence-based)
    │   │   └── index.ts
    │   │
    │   ├── notifications/            # FR-40..41
    │   │   ├── api/notificationsApi.ts
    │   │   ├── components/
    │   │   │   ├── NotificationInbox.tsx  # In-app Notification feed (read/unread)
    │   │   │   └── PreferencesForm.tsx    # NotificationType, IsEnabled, PreferredTime, MaxPerDay
    │   │   └── index.ts
    │   │
    │   ├── profile/                  # FR-3, NFR-6
    │   │   ├── components/
    │   │   │   ├── ProfileEditor.tsx      # Edits profile & triggers plan regeneration (FR-3)
    │   │   │   └── PrivacyControls.tsx    # Informed consent status, export data, delete account
    │   │   └── index.ts
    │   │
    │   └── admin/                    # FR-42..43 (Lazy-loaded admin bundle)
    │       ├── api/adminApi.ts
    │       └── components/            # UsersTable, ExerciseCatalog, FoodCatalog, Templates, AiCorrections
    │
    └── pages/                        # Route entry components
        ├── LoginPage.tsx
        ├── OnboardingPage.tsx
        ├── DashboardPage.tsx
        ├── NutritionPage.tsx
        ├── FoodScanPage.tsx
        ├── ChatPage.tsx
        ├── WorkoutsPage.tsx
        ├── LiveTrackerPage.tsx
        ├── InBodyPage.tsx
        ├── ProfilePage.tsx
        └── admin/
            └── AdminDashboardPage.tsx
```

---

## 4. Design Tokens (`src/styles/tokens.css`)

```css
:root {
  /* Main: forest green */
  --green-700: #1F4D3A;   /* primary: buttons, headings, active states */
  --green-500: #2E6B52;   /* hover, secondary green */
  --green-100: #D6E8DF;   /* success and soft green backgrounds */

  /* Main: cream */
  --cream-100: #FBF6EC;   /* page background */
  --cream-50:  #FFFDF8;   /* cards, text on green */
  --cream-300: #E9DDC3;   /* borders, bar tracks, dividers */

  /* Main/Neutral: dark brown (warm typography, espresso surfaces, earthy accents) */
  --brown-900: #2A1D15;   /* primary body text, strong headings, dark modal/tracker headers */
  --brown-700: #4A3528;   /* secondary headings, active icons, workout intensity badges */
  --brown-500: #755B4B;   /* muted labels, timestamps, placeholders */
  --brown-200: #D8C7B8;   /* warm subtle dividers, disabled borders */

  /* Secondary: coral (alerts, warnings, streaks, macro highlights) */
  --coral-600: #C84B31;   /* errors, destructive actions, RequiresDoctor flag */
  --coral-500: #E06D53;   /* streak flame, calorie/macro highlight, secondary CTA */
  --coral-100: #FCE8E3;   /* soft warning / medical disclaimer banner background */

  /* Semantic Aliases */
  --bg-page: var(--cream-100);
  --bg-card: var(--cream-50);
  --bg-dark-surface: var(--brown-900);
  --text-primary: var(--brown-900);
  --text-secondary: var(--brown-500);
  --text-on-dark: var(--cream-50);
  --border-default: var(--cream-300);
}
```

---

## 5. Critical Domain & Web Implementation Flows

### 1. AI Validation & Confirmation (`contracts/ai-validation.types.ts`)
- Wrap biometric inputs using `ObservedValue` (`{ value, unit, provenance, recorded_at, device? }`).
- **Never collect derived values** (`BMI`, `LBM`, `FatMass`, `Age`) as editable user truth—display the derived values returned in `validation_report.derived_values`.
- When `validation_report.status` is `invalid` or `valid_with_warnings` (e.g., `height = 17.8`), render `ValidationIssueBanner` with the backend's `reason_code` and suggestion so the user explicitly confirms or corrects the input—never silently auto-correct.

### 2. Browser On-Device Pose Tracking (`workers/poseTracker.worker.ts`)
- Request webcam access via `navigator.mediaDevices.getUserMedia` inside `usePoseSession.ts`.
- Transfer frames to `poseTracker.worker.ts` running MediaPipe Pose so video stays 100% on the user's device (NFR-7) and UI feedback stays under `200 ms` (NFR-1).
- On session end, persist only the aggregated `WorkoutSession` metrics (`TotalReps`, `AvgFormAccuracy`, `CommonMistakes`, `Duration`) to the backend.

### 3. Human-in-the-Loop Food Logging (`MealReviewEditor.tsx`)
- Both **Food Photo Analysis** (`FoodPhotoCapture.tsx`) and **Nutrition Chatbot** (`ChatThread.tsx`) pass extracted items into `MealReviewEditor.tsx` before committing a `Meal`.
- Display `Confidence`, `Assumption`, and set `UserCorrected = true` on any `MealItem` the user modifies.

### 4. Offline Plan Viewing & Sync (`shared/api/queryClient.ts`)
- Persist TanStack Query cache (`WorkoutPlan`, `WorkoutDay`, `NutritionTarget`) to browser IndexedDB so users can view their plans offline (NFR-13).
- Listen to browser `online`/`offline` events in `useOnlineStatus.ts` to flush queued `WorkoutSession` or `Meal` logs once connectivity returns.
