import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { GarmentActions, GarmentState } from '@imagiwear/types';

export type { GarmentActions, GarmentState } from '@imagiwear/types';

const initialState: GarmentState = {
  currentTextureUrl: null,
  garmentColor: '#ffffff',
};

export const useGarmentStore = create<GarmentState & GarmentActions>()(
  subscribeWithSelector((set) => ({
    ...initialState,
    setTextureUrl: (url) => set({ currentTextureUrl: url }),
    setGarmentColor: (color) => set({ garmentColor: color }),
    reset: () => set(initialState),
  })),
);
