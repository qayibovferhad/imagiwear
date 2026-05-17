import * as THREE from 'three';
import type { GarmentPattern, PatternOptions, FreeStripe } from '@imagiwear/store';

const SIZE = 512;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function buildPatternTexture(
  pattern: GarmentPattern,
  primary: string,
  secondary: string,
  opts: PatternOptions,
  freeStripes: FreeStripe[],
): THREE.DataTexture {
  const data = new Uint8Array(SIZE * SIZE * 4);
  const [pr, pg, pb] = hexToRgb(primary);
  const [sr, sg, sb] = hexToRgb(secondary);
  const count = Math.max(1, Math.round(opts.stripeCount));
  const split = Math.min(0.9, Math.max(0.1, opts.splitPosition));
  const angleRad = (opts.gradientAngle * Math.PI) / 180;

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const idx = (y * SIZE + x) * 4;
      let r: number, g: number, b: number;
      const u = x / SIZE;
      const v = y / SIZE;

      switch (pattern) {
        case 'solid': {
          [r, g, b] = [pr, pg, pb];
          break;
        }
        case 'h_stripe': {
          const band = Math.floor(v * count);
          if (opts.customStripes.length > 0) {
            [r, g, b] = hexToRgb(opts.customStripes[band % opts.customStripes.length]);
          } else {
            [r, g, b] = band % 2 === 0 ? [pr, pg, pb] : [sr, sg, sb];
          }
          break;
        }
        case 'v_stripe': {
          const band = Math.floor(u * count);
          if (opts.customStripes.length > 0) {
            [r, g, b] = hexToRgb(opts.customStripes[band % opts.customStripes.length]);
          } else {
            [r, g, b] = band % 2 === 0 ? [pr, pg, pb] : [sr, sg, sb];
          }
          break;
        }
        case 'color_block': {
          [r, g, b] = v < split ? [pr, pg, pb] : [sr, sg, sb];
          break;
        }
        case 'gradient': {
          const t = Math.min(1, Math.max(0,
            u * Math.cos(angleRad) + v * Math.sin(angleRad),
          ));
          r = Math.round(pr + (sr - pr) * t);
          g = Math.round(pg + (sg - pg) * t);
          b = Math.round(pb + (sb - pb) * t);
          break;
        }
        case 'free_stripe': {
          r = pr; g = pg; b = pb;
          for (const stripe of freeStripes) {
            const θ = (stripe.angle * Math.PI) / 180;
            const d = u * (-Math.sin(θ)) + v * Math.cos(θ);
            if (Math.abs(d - stripe.position) <= stripe.width / 2) {
              [r, g, b] = hexToRgb(stripe.color);
            }
          }
          break;
        }
        default:
          [r, g, b] = [pr, pg, pb];
      }

      data[idx]     = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = true;
  tex.needsUpdate = true;
  return tex;
}
