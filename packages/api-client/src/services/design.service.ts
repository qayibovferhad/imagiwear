import { apiClient } from '../lib/axios';

// Placeholder — expand with real domain types as features are built.
export const designService = {
  async list(): Promise<unknown[]> {
    const { data } = await apiClient.get<{ designs: unknown[] }>('/api/designs');
    return data.designs;
  },

  async generate(prompt: string, color?: string): Promise<unknown> {
    const { data } = await apiClient.post('/api/designs/generate', { prompt, color });
    return data;
  },
};
