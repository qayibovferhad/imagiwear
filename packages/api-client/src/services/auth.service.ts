import type { AuthBody, AuthResponse } from '@imagiwear/types';
import { apiClient } from '../lib/axios';

export const authService = {
  async register(body: AuthBody): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('/api/auth/register', body);
    return data;
  },

  async login(body: AuthBody): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('/api/auth/login', body);
    return data;
  },
};
