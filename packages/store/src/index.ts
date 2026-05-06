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
