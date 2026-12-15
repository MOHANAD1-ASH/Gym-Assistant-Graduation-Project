import type { MedicalCondition } from '@/contracts/api.types';
import type { ValidationReport } from '@/contracts/ai-validation.types';
import { httpRequest } from '@/shared/api/httpClient';
import type { OnboardingDraft } from '../schemas/onboarding.schema';

export const onboardingApi = {
  getConditions: () => httpRequest<MedicalCondition[]>('/medical-conditions'),
  submitOnboarding: (payload: OnboardingDraft) =>
    httpRequest<{ validation_report: ValidationReport }>('/onboarding', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
