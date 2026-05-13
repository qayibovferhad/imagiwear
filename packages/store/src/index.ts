import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

// Extend this store as features are added.
export const useAppStore = create<Record<string, never>>()(
  subscribeWithSelector(() => ({})),
);
