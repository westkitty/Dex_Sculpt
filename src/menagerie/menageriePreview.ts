import * as THREE from 'three';
import { createLyriborisModel, type LyriborisAnimationState } from './LyriborisModel';
import { createSkymournModel, type SkymournAnimationState } from './SkymournModel';
import { createGridsaintModel, type GridsaintAnimationState } from './GridsaintModel';
import { createFoldhowlModel, type FoldhowlAnimationState } from './FoldhowlModel';
import { createMagmaPleuronModel, type MagmaPleuronAnimationState } from './MagmaPleuronModel';
import { createFeralseedModel, type FeralseedAnimationState, type BotanicalSampleKind } from './FeralseedModel';
import { createCradleExeModel, type CradleExeAnimationState, type CradleManifestationStage } from './CradleExeModel';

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
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        state.thermalShift = state.thermalShift <= 0 ? -0.85 : 0.85;
        return `Skymourn: thermal dial shifted (${state.thermalShift < 0 ? 'cooler frost surge' : 'warmer ember vent'}).`;
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  if (specimenId === 'gridsaint') {
    const model = createGridsaintModel();
    let policyStep = 0;
    const patterns: readonly (readonly boolean[])[] = [
      [true, true, true, false, false, true],
      [true, false, true, true, false, false],
      [true, true, false, true, true, false],
    ];
    const state: GridsaintAnimationState = {
      elapsed: 0,
      supplyLevel: 0.62,
      districtLit: patterns[0],
      districtIntensity: patterns[0].map((v) => (v ? 0.85 : 0)),
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        policyStep = (policyStep + 1) % patterns.length;
        state.supplyLevel = 0.45 + policyStep * 0.24;
        state.districtLit = patterns[policyStep];
        state.districtIntensity = patterns[policyStep].map((v) => (v ? 0.95 : 0));
        return `Gridsaint: redistributed selective current (policy #${policyStep + 1}).`;
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  if (specimenId === 'foldhowl') {
    const model = createFoldhowlModel();
    const state: FoldhowlAnimationState = {
      elapsed: 0,
      observerAzimuth: 0.6,
      toyPhase: 0,
      distortionLevel: 0.5,
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        state.toyPhase = (state.toyPhase + 1) % 6;
        state.distortionLevel = 0.95;
        return `Foldhowl: geometric toy twisted to phase ${state.toyPhase}; orbit to inspect spatial contradiction.`;
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        state.observerAzimuth = 0.6 + Math.sin(state.elapsed * 0.35) * 0.7;
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  if (specimenId === 'magma-pleuron') {
    const model = createMagmaPleuronModel();
    let routeStep = 0;
    const state: MagmaPleuronAnimationState = {
      elapsed: 0,
      thermalPulse: 0.45,
      channelHeat: [0.55, 0.12, 0.45, 0.08, 0.18],
      channelCrust: [0.3, 0.15, 0.28, 0.12, 0.16],
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        routeStep = (routeStep + 1) % 5;
        const heat = [0.1, 0.1, 0.1, 0.1, 0.1];
        const crust = [0.25, 0.25, 0.25, 0.25, 0.25];
        heat[routeStep] = 0.95;
        heat[(routeStep + 2) % 5] = 0.8;
        crust[routeStep] = 0.85;
        state.channelHeat = heat;
        state.channelCrust = crust;
        state.thermalPulse = 0.98;
        return `Magma Pleuron: redirected melt into channels [${routeStep}, ${(routeStep + 2) % 5}].`;
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  if (specimenId === 'feralseed') {
    const model = createFeralseedModel();
    const samples: readonly BotanicalSampleKind[] = ['fern', 'moss', 'orchid'];
    let idx = 0;
    const state: FeralseedAnimationState = {
      elapsed: 0,
      petalSpeed: 1.0,
      mutationPulse: 0.35,
      sampleKind: 'fern',
      mutationSeed: 1,
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        idx = (idx + 1) % samples.length;
        state.sampleKind = samples[idx];
        state.mutationSeed += 1;
        state.mutationPulse = 1.0;
        return `Feralseed: rewrote ${state.sampleKind} botanical sample in countergarden tray.`;
      },
      update(dt: number): void {
        state.elapsed += Math.min(dt, 0.1);
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  if (specimenId === 'cradle-exe') {
    const model = createCradleExeModel();
    const stages: readonly CradleManifestationStage[] = ['Initiating', 'Forming', 'Persistent', 'Unstable', 'Retiring'];
    let stageIdx = 1;
    let stageTimer = 0;
    const state: CradleExeAnimationState = {
      elapsed: 0,
      stage: 'Forming',
      stageProgress: 0.5,
      melodyIndex: 0,
      refusing: false,
      effectsEnabled: true,
      reducedMotion: false,
      qualityTier: 'high',
    };
    return {
      root: model.root,
      setEffectsEnabled(enabled: boolean): void {
        state.effectsEnabled = enabled;
        model.update(0, state);
      },
      triggerEnrichment(): string {
        stageIdx = 0;
        stageTimer = 0;
        state.melodyIndex = (state.melodyIndex + 1) % 5;
        state.stage = 'Initiating';
        state.stageProgress = 0;
        return `Cradle.exe: music box lullaby #${state.melodyIndex + 1} initiated shelter manifestation.`;
      },
      update(dt: number): void {
        const safeDt = Math.min(dt, 0.1);
        state.elapsed += safeDt;
        stageTimer += safeDt;
        if (stageTimer > 1.8) {
          stageTimer = 0;
          stageIdx = (stageIdx + 1) % stages.length;
          state.stage = stages[stageIdx];
        }
        state.stageProgress = stageTimer / 1.8;
        model.update(dt, state);
      },
      dispose(): void {
        model.dispose();
      },
    };
  }

  return null;
}
