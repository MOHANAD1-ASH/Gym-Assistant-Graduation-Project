import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { idbPersister, queryClient } from '@/shared/api/queryClient';
import i18n from '@/shared/i18n';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <I18nextProvider i18n={i18n}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister: idbPersister }}
      >
        {children}
      </PersistQueryClientProvider>
    </I18nextProvider>
  );
}
