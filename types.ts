export type MeditationMode = 'COUNT_UP' | 'COUNT_DOWN';

export interface BreathPacerConfig {
  inhale: number;
  holdIn: number;
  exhale: number;
  holdOut: number;
}

export interface Exercise {
  id: string;
  name: string;
  defaults: {
    mode: MeditationMode;
    durationMinutes: number;
    breathPacer?: BreathPacerConfig;
  };
}

export interface Distraction {
  timestamp: number;
  tag: string;
}

export interface Session {
  id: string;
  exerciseId: string;
  startTimestamp: number;
  endTimestamp?: number;
  durationSec: number;
  mode: MeditationMode;
  distractions: Distraction[];
  notes?: string;
  // for breathwork sessions
  presetId?: string;
  presetName?: string;
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  notes: string;
  exerciseId?: string;
}

export enum BreathworkPhaseType {
  Inhale = 'INHALE',
  Exhale = 'EXHALE',
  Hold = 'HOLD',
  Gap = 'GAP',
  InhaleLeft = 'INHALE_LEFT',
  ExhaleRight = 'EXHALE_RIGHT',
  InhaleRight = 'INHALE_RIGHT',
  ExhaleLeft = 'EXHALE_LEFT',
  SighInhale = 'SIGH_INHALE',
  SighInhaleTopUp = 'SIGH_INHALE_TOP_UP',
  SighExhale = 'SIGH_EXHALE',
}

export enum Bandha {
    Neck = 'NECK',
    Lower = 'LOWER',
}

export interface BreathworkPhase {
  type: BreathworkPhaseType;
  durationSec: number;
  name: string;
  bandhas?: Bandha[];
}

export interface BreathworkInstructions {
  title: string;
  steps: string[];
  image?: 'VAJRA_FIST';
}

export enum SafetyWarning {
    PracticeLyingDown = 'PRACTICE_LYING_DOWN',
}

export interface BreathworkPreset {
  id: string;
  name: string;
  description: string;
  instructions: BreathworkInstructions;
  rounds: number;
  phases: BreathworkPhase[];
  canUseBandhas: boolean;
  safetyWarning?: SafetyWarning;
}

export interface ActiveBreathworkSession {
  preset: BreathworkPreset;
  rounds: number;
  durationSec: number | null;
  bandhasEnabled: boolean;
}