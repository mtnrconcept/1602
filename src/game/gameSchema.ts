export type PuzzleType =
  | "TEXT_ORDER"
  | "VISUAL_ASSEMBLY"
  | "SLIDER_CANON"
  | "MAP_PLACEMENT"
  | "DIALOGUE"
  | "RING_COMBINATION"
  | "TANGRAM"
  | "TARGET_SHOOT"
  | "AUDIO_MAZE"
  | "GEAR_RATIO";

export interface UnlockCondition {
  requiredPuzzleIds?: string[];
  requiredJournalEntryIds?: string[];
  requiredItems?: string[];
}

export interface Reward {
  journalEntryIds?: string[];
  unlockZoneIds?: string[];
  unlockPuzzleIds?: string[];
  items?: string[];
}

export interface DialogueChoice {
  id: string;
  text: string;
  suspicionDelta?: number;
  trustDelta?: number;
  nextNodeId?: string | null;
  reward?: Reward;
}

export interface DialogueNode {
  id: string;
  text: string;
  choices: DialogueChoice[];
}

export interface NPC {
  id: string;
  name: string;
  role: string;
  portraitUrl?: string;
  dialogueTree: DialogueNode[];
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  chapterId?: string;
}

export interface Zone {
  id: string;
  name: string;
  description: string;
  chapterId: string;
  mapPosition: { x: number; y: number };
  unlockCondition?: UnlockCondition;
  npcIds?: string[];
  puzzleIds?: string[];
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  zoneIds: string[];
  isUnlockedByDefault?: boolean;
}

export interface BasePuzzleConfig {
  id: string;
  type: PuzzleType;
  title: string;
  description: string;
  chapterId: string;
  zoneId: string;
  data: Record<string, unknown>;
  reward: Reward;
  unlockCondition?: UnlockCondition;
}

export interface GameConfig {
  id: string;
  title: string;
  description: string;
  chapters: Chapter[];
  zones: Zone[];
  npcs: NPC[];
  journalEntries: JournalEntry[];
  puzzles: BasePuzzleConfig[];
}
