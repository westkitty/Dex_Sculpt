import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import menagerieCatalog from '../src/data/drakkenMenagerieCatalog.json';
import { createMenageriePreview } from '../src/menagerie/menageriePreview';

const root = resolve(process.cwd());

const EXPECTED_IDS = [
  'magma-pleuron',
  'lyriboris',
  'feralseed',
  'foldhowl',
  'gridsaint',
  'cradle-exe',
  'skymourn',
];

describe('DEX//SCULPT — Drakken Menagerie companion collection & boundary', () => {
  it('contains exactly the seven approved Menagerie specimens and excludes superseded/E02 strains', () => {
    const specs = menagerieCatalog.specimens;
    expect(specs).toHaveLength(7);
    const ids = specs.map((s) => s.specimen_id);
    expect(ids).toEqual(EXPECTED_IDS);
    for (const excluded of ['archivore', 'memorialvein', 'nullthorn', 'gorevault', 'ringthroat']) {
      expect(ids).not.toContain(excluded);
    }
  });

  it('maintains 7/7 SHA-256 parity for all procedural sources, thumbnails, and excludes private locators/GLBs', () => {
    const rawJson = readFileSync(resolve(root, 'src/data/drakkenMenagerieCatalog.json'), 'utf8');
    expect(rawJson).not.toMatch(/drive\.google\.com|\/Users\/|@gmail\.com|\.glb|\b1[A-Za-z0-9_-]{27,34}\b/);

    const ready = menagerieCatalog.specimens.filter((s) => s.availability === 'procedural-3d-ready');
    expect(ready).toHaveLength(7);
    expect(menagerieCatalog.specimens.filter((s) => s.availability === 'planned')).toHaveLength(0);

    for (const s of ready) {
      expect(s.procedural_source).toBeTruthy();
      const abs = resolve(root, s.procedural_source!);
      expect(existsSync(abs)).toBe(true);
      const actualSha = createHash('sha256').update(readFileSync(abs)).digest('hex');
      expect(actualSha).toBe(s.procedural_source_sha256);

      expect(s.thumbnail).toBeTruthy();
      const thumbPath = resolve(root, 'public', s.thumbnail!.replace(/^\.\//, ''));
      expect(existsSync(thumbPath)).toBe(true);
    }
  });

  it('builds, animates, toggles effects, triggers enrichment, and disposes cleanly for all 7 specimens', () => {
    for (const id of EXPECTED_IDS) {
      const preview = createMenageriePreview(id);
      expect(preview).not.toBeNull();
      preview!.update(0.05);
      preview!.setEffectsEnabled(false);
      preview!.update(0.05);
      preview!.setEffectsEnabled(true);
      const msg = preview!.triggerEnrichment();
      expect(msg.length).toBeGreaterThan(10);
      preview!.update(0.05);
      preview!.dispose();
    }
  });
});
