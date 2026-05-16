import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

export interface GarmentState {
  currentTextureUrl: string | null;
  garmentColor: string;
}

export interface GarmentActions {
  setTextureUrl: (url: string | null) => void;
  setGarmentColor: (color: string) => void;
  reset: () => void;
}

const INITIAL_STATE: GarmentState = {
  currentTextureUrl: null,
  garmentColor: '#00f5ff',
};

export const useGarmentStore = create<GarmentState & GarmentActions>()(
  subscribeWithSelector((set) => ({
    ...INITIAL_STATE,
    setTextureUrl: (url) => set({ currentTextureUrl: url }),
    setGarmentColor: (color) => set({ garmentColor: color }),
    reset: () => set(INITIAL_STATE),
  })),
);
