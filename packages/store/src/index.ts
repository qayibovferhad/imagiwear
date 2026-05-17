import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

export type GarmentType = 'TSHIRT' | 'LONG_SLEEVE' | 'SWEATSHIRT';

export interface GarmentState {
  garmentType: GarmentType;
  currentTextureUrl: string | null;
  garmentColor: string;
}

export interface GarmentActions {
  setGarmentType: (type: GarmentType) => void;
  setTextureUrl: (url: string | null) => void;
  setGarmentColor: (color: string) => void;
  reset: () => void;
}

const INITIAL_STATE: GarmentState = {
  garmentType: 'TSHIRT',
  currentTextureUrl: null,
  garmentColor: '#ffffff',
};

export const useGarmentStore = create<GarmentState & GarmentActions>()(
  subscribeWithSelector((set) => ({
    ...INITIAL_STATE,
    setGarmentType: (type) => set({ garmentType: type }),
    setTextureUrl: (url) => set({ currentTextureUrl: url }),
    setGarmentColor: (color) => set({ garmentColor: color }),
    reset: () => set(INITIAL_STATE),
  })),
);
