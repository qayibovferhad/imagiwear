export type GarmentColor = string; // hex, e.g. '#ffffff'
export type TextureUrl = string;   // fully-qualified URL

export interface GarmentState {
  currentTextureUrl: TextureUrl | null;
  garmentColor: GarmentColor;
}

export interface GarmentActions {
  setTextureUrl: (url: TextureUrl | null) => void;
  setGarmentColor: (color: GarmentColor) => void;
  reset: () => void;
}
