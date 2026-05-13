import type { GarmentColor, TextureUrl } from './garment';

export type DesignStatus = 'pending' | 'generating' | 'completed' | 'failed';

export interface Design {
  id: string;
  userId: string;
  prompt: string;
  color: GarmentColor;
  textureUrl: TextureUrl | null;
  status: DesignStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDesignInput {
  prompt: string;
  color?: GarmentColor;
}
