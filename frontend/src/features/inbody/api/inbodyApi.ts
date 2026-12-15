import type { ValidationReport } from '@/contracts/ai-validation.types';
import type { InBodyRecord } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const inbodyApi = {
  getRecords: () => httpRequest<InBodyRecord[]>('/inbody'),
  uploadOcr: (file: File) => {
    const formData = new FormData();
    formData.append('report', file);
    return httpRequest<{ draft: Partial<InBodyRecord>; validation_report: ValidationReport }>(
      '/inbody/ocr',
      { method: 'POST', body: formData },
    );
  },
  confirmRecord: (payload: Omit<InBodyRecord, 'recordId' | 'userId'>) =>
    httpRequest<{ record: InBodyRecord; validation_report: ValidationReport }>('/inbody', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
