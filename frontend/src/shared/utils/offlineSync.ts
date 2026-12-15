import { httpRequest } from '@/shared/api/httpClient';
import { storage } from './storage';

export interface QueuedMutation {
  id: string;
  endpoint: string;
  method: 'POST' | 'PUT' | 'PATCH';
  payload: unknown;
  queuedAt: string;
}

export function enqueueOfflineMutation(
  item: Omit<QueuedMutation, 'id' | 'queuedAt'>,
) {
  const queue = storage.getOfflineQueue<QueuedMutation>();
  queue.push({
    ...item,
    id: crypto.randomUUID(),
    queuedAt: new Date().toISOString(),
  });
  storage.setOfflineQueue(queue);
}

export async function flushOfflineQueue(): Promise<void> {
  if (!navigator.onLine) return;
  const queue = storage.getOfflineQueue<QueuedMutation>();
  if (queue.length === 0) return;

  const remaining: QueuedMutation[] = [];
  for (const item of queue) {
    try {
      await httpRequest(item.endpoint, {
        method: item.method,
        body: JSON.stringify(item.payload),
      });
    } catch {
      remaining.push(item);
    }
  }
  storage.setOfflineQueue(remaining);
}
