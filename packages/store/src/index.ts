import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

export type GarmentType = 'TSHIRT' | 'LONG_SLEEVE' | 'SWEATSHIRT';
export type GarmentPattern = 'solid' | 'h_stripe' | 'v_stripe' | 'color_block' | 'gradient' | 'free_stripe';

export interface PatternOptions {
  stripeCount: number;
  splitPosition: number;
  gradientAngle: number;
  customStripes: string[];
}

export interface FreeStripe {
  id: string;
  color: string;
  position: number; // 0–1, center along perpendicular axis
  width: number;    // 0.01–0.5, fraction of texture
  angle: number;    // 0–180°, stripe direction
}

export interface PendingStripe {
  color: string;
  width: number;
  angle: number;
}

export interface GarmentState {
  garmentType: GarmentType;
  garmentColor: string;
  secondaryColor: string;
  garmentPattern: GarmentPattern;
  patternOptions: PatternOptions;
  freeStripes: FreeStripe[];
  isPlacingStripe: boolean;
  pendingStripe: PendingStripe;
  currentTextureUrl: string | null;
  meshColors: Record<string, string>;
  discoveredMeshes: string[];
  meshLabels: Record<string, string>;
}

export interface GarmentActions {
  setGarmentType: (type: GarmentType) => void;
  setGarmentColor: (color: string) => void;
  setSecondaryColor: (color: string) => void;
  setGarmentPattern: (pattern: GarmentPattern) => void;
  setPatternOptions: (opts: Partial<PatternOptions>) => void;
  addFreeStripe: () => void;
  removeFreeStripe: (id: string) => void;
  updateFreeStripe: (id: string, updates: Partial<Omit<FreeStripe, 'id'>>) => void;
  startPlacingStripe: () => void;
  cancelPlacingStripe: () => void;
  setPendingStripe: (updates: Partial<PendingStripe>) => void;
  placeFreeStripeAtUV: (u: number, v: number) => void;
  setTextureUrl: (url: string | null) => void;
  setMeshColor: (meshName: string, color: string) => void;
  setDiscoveredMeshes: (names: string[], labels: Record<string, string>) => void;
  resetMeshColors: () => void;
  reset: () => void;
}

const INITIAL_STATE: GarmentState = {
  garmentType: 'TSHIRT',
  garmentColor: '#ffffff',
  secondaryColor: '#00f5ff',
  garmentPattern: 'solid',
  patternOptions: {
    stripeCount: 8,
    splitPosition: 0.5,
    gradientAngle: 135,
    customStripes: [],
  },
  freeStripes: [],
  isPlacingStripe: false,
  pendingStripe: { color: '#00f5ff', width: 0.08, angle: 0 },
  currentTextureUrl: null,
  meshColors: {},
  discoveredMeshes: [],
  meshLabels: {},
};

let _id = 0;

export const useGarmentStore = create<GarmentState & GarmentActions>()(
  subscribeWithSelector((set) => ({
    ...INITIAL_STATE,
    setGarmentType: (type) => set({ garmentType: type, meshColors: {}, discoveredMeshes: [], meshLabels: {} }),
    setGarmentColor: (color) => set({ garmentColor: color }),
    setSecondaryColor: (color) => set({ secondaryColor: color }),
    setGarmentPattern: (pattern) => set({ garmentPattern: pattern }),
    setPatternOptions: (opts) =>
      set((s) => ({ patternOptions: { ...s.patternOptions, ...opts } })),
    addFreeStripe: () =>
      set((s) => ({
        freeStripes: [
          ...s.freeStripes,
          { id: String(++_id), color: '#00f5ff', position: 0.5, width: 0.08, angle: 0 },
        ],
      })),
    removeFreeStripe: (id) =>
      set((s) => ({ freeStripes: s.freeStripes.filter((st) => st.id !== id) })),
    updateFreeStripe: (id, updates) =>
      set((s) => ({
        freeStripes: s.freeStripes.map((st) => (st.id === id ? { ...st, ...updates } : st)),
      })),
    startPlacingStripe: () => set({ isPlacingStripe: true }),
    cancelPlacingStripe: () => set({ isPlacingStripe: false }),
    setPendingStripe: (updates) =>
      set((s) => ({ pendingStripe: { ...s.pendingStripe, ...updates } })),
    placeFreeStripeAtUV: (u, v) =>
      set((s) => {
        const θ = (s.pendingStripe.angle * Math.PI) / 180;
        const position = u * (-Math.sin(θ)) + v * Math.cos(θ);
        return {
          isPlacingStripe: false,
          freeStripes: [
            ...s.freeStripes,
            {
              id: String(++_id),
              color: s.pendingStripe.color,
              width: s.pendingStripe.width,
              angle: s.pendingStripe.angle,
              position: Math.min(1, Math.max(0, position)),
            },
          ],
        };
      }),
    setTextureUrl: (url) => set({ currentTextureUrl: url }),
    setMeshColor: (meshName, color) =>
      set((s) => ({ meshColors: { ...s.meshColors, [meshName]: color } })),
    setDiscoveredMeshes: (names, labels) => set({ discoveredMeshes: names, meshLabels: labels }),
    resetMeshColors: () => set({ meshColors: {} }),
    reset: () => set(INITIAL_STATE),
  })),
);
