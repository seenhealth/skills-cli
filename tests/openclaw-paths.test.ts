import { describe, it, expect } from 'vitest';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getOpenClawGlobalSkillsDir } from '../src/agents.ts';

describe('openclaw global path resolution', () => {
  const home = join(tmpdir(), 'home');
  const openclaw = join(home, '.openclaw');
  const clawdbot = join(home, '.clawdbot');
  const moltbot = join(home, '.moltbot');

  it('prefers ~/.openclaw when present', () => {
    const exists = (path: string) => path === openclaw || path === clawdbot || path === moltbot;
    expect(getOpenClawGlobalSkillsDir(home, exists)).toBe(join(openclaw, 'skills'));
  });

  it('falls back to ~/.clawdbot when ~/.openclaw is missing', () => {
    const exists = (path: string) => path === clawdbot || path === moltbot;
    expect(getOpenClawGlobalSkillsDir(home, exists)).toBe(join(clawdbot, 'skills'));
  });

  it('falls back to ~/.moltbot when only legacy path exists', () => {
    const exists = (path: string) => path === moltbot;
    expect(getOpenClawGlobalSkillsDir(home, exists)).toBe(join(moltbot, 'skills'));
  });

  it('defaults to ~/.openclaw when no known path exists', () => {
    expect(getOpenClawGlobalSkillsDir(home, () => false)).toBe(join(openclaw, 'skills'));
  });
});
