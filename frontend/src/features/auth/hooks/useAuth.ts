import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/shared/api/queryKeys';
import { storage } from '@/shared/utils/storage';
import { authApi } from '../api/authApi';

export function useAuth() {
  const hasToken = Boolean(storage.getToken());
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authApi.getMe,
    enabled: hasToken,
  });
}
