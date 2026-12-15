import type { ChatMessage } from '@/contracts/api.types';
import { httpRequest } from '@/shared/api/httpClient';

export const chatApi = {
  getMessages: (conversationId: string) =>
    httpRequest<ChatMessage[]>(`/conversations/${conversationId}/messages`),
  sendMessage: (conversationId: string, text: string) =>
    httpRequest<ChatMessage>(`/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    }),
};
