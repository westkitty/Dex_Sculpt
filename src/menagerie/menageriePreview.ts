import * as THREE from 'three';
import { createLyriborisModel, type LyriborisAnimationState } from './LyriborisModel';
import { createSkymournModel, type SkymournAnimationState } from './SkymournModel';

export interface MenageriePreviewController {
  readonly root: THREE.Group;
  setEffectsEnabled(enabled: boolean): void;
  triggerEnrichment(): string;
  update(dt: number): void;
  dispose(): void;
}

export function createMenageriePreview(specimenId: string): MenageriePreviewController | null {
  if (specimenId === 'lyriboris') {
    const model = createLyriborisModel();
    const state: LyriborisAnimationState = {
      elapsed: 0,
      resonanceIntensity: 0.3,
      pitchNormalized: 0.5,
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    let boost = 0;
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        boost = 2.8;
        state.resonanceIntensity = 0.98;
        state.pitchNormalized = (state.pitchNormalized + 0.37) % 1.0;
        return 'Lyriboris: harmonic resonance pulse triggered.';
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        if (boost > 0) {
          boost = Math.max(0, boost - dt);
          state.resonanceIntensity = 0.3 + 0.68 * (boost / 2.8);
        }
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  if (specimenId === 'skymourn') {
    const model = createSkymournModel();
    const state: SkymournAnimationState = {
      elapsed: 0,
      thermalShift: 0,
      attentionShift: 0,
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    let stimTime = 0;
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        stimTime = 3.2;
        state.thermalShift = state.thermalShift <= 0 ? -0.85 : 0.85;
        state.attentionShift = 0.85;
        return `Skymourn: thermal stimulus (${state.thermalShift < 0 ? 'Cooler/Frost' : 'Warmer/Ember'}) active.`;
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        if (stimTime > 0) {
          stimTime = Math.max(0, stimTime - dt);
          if (stimTime === 0) {
            state.thermalShift = 0;
            state.attentionShift = 0;
          }
        }
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  return null;
}
