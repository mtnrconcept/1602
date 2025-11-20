import React, { createContext, useContext, useMemo, useState } from "react";
import { gameConfig } from "../game/gameConfig";
import type { BasePuzzleConfig, GameConfig } from "../game/gameSchema";

type Screen = "splash" | "home" | "map" | "chapter" | "zone" | "puzzle" | "final";

type GameState = {
  screen: Screen;
  config: GameConfig;
  chapterId?: string;
  zoneId?: string;
  puzzleId?: string;
  solvedPuzzles: Set<string>;
  unlockedZones: Set<string>;
  unlockedPuzzles: Set<string>;
  items: Set<string>;
  journalEntries: Set<string>;
  codexOpen: boolean;
  inventoryOpen: boolean;
  startGame: () => void;
  goHome: () => void;
  goMap: () => void;
  openChapter: (chapterId: string) => void;
  openZone: (zoneId: string) => void;
  openPuzzle: (puzzleId: string) => void;
  completePuzzle: (puzzle: BasePuzzleConfig) => void;
  applyReward: (r: BasePuzzleConfig["reward"]) => void;
  toggleCodex: () => void;
  toggleInventory: () => void;
  getZone: (id: string) => GameConfig["zones"][number] | undefined;
  getChapter: (id: string) => GameConfig["chapters"][number] | undefined;
  getPuzzle: (id: string) => BasePuzzleConfig | undefined;
  getJournalTitle: (id: string) => string;
  canTriggerFinal: () => boolean;
  triggerFinal: () => void;
};

const Ctx = createContext<GameState | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>("splash");
  const [chapterId, setChapterId] = useState<string | undefined>(undefined);
  const [zoneId, setZoneId] = useState<string | undefined>(undefined);
  const [puzzleId, setPuzzleId] = useState<string | undefined>(undefined);

  const [solvedPuzzles] = useState(new Set<string>());
  const [unlockedZones] = useState(new Set<string>());
  const [unlockedPuzzles] = useState(new Set<string>());
  const [items] = useState(new Set<string>());
  const [journalEntries] = useState(new Set<string>());

  const [codexOpen, setCodexOpen] = useState(false);
  const [inventoryOpen, setInventoryOpen] = useState(false);

  const config = gameConfig;

  React.useEffect(() => {
    config.chapters.forEach((ch) => {
      if (ch.isUnlockedByDefault) ch.zoneIds.forEach((z) => unlockedZones.add(z));
    });
  }, [config.chapters, unlockedZones]);

  const api: GameState = useMemo(
    () => ({
      screen,
      config,
      chapterId,
      zoneId,
      puzzleId,
      solvedPuzzles,
      unlockedZones,
      unlockedPuzzles,
      items,
      journalEntries,
      codexOpen,
      inventoryOpen,
      startGame: () => setScreen("home"),
      goHome: () => setScreen("home"),
      goMap: () => setScreen("map"),
      openChapter: (id) => {
        setChapterId(id);
        setScreen("chapter");
      },
      openZone: (id) => {
        setZoneId(id);
        setScreen("zone");
      },
      openPuzzle: (id) => {
        setPuzzleId(id);
        setScreen("puzzle");
      },
      completePuzzle: (p) => {
        solvedPuzzles.add(p.id);
        api.applyReward(p.reward);
        setPuzzleId(undefined);
        setScreen("zone");
      },
      applyReward: (r) => {
        r.journalEntryIds?.forEach((j) => journalEntries.add(j));
        r.unlockZoneIds?.forEach((z) => unlockedZones.add(z));
        r.unlockPuzzleIds?.forEach((p) => unlockedPuzzles.add(p));
        r.items?.forEach((it) => items.add(it));
      },
      toggleCodex: () => setCodexOpen((v) => !v),
      toggleInventory: () => setInventoryOpen((v) => !v),
      getZone: (id) => config.zones.find((z) => z.id === id),
      getChapter: (id) => config.chapters.find((c) => c.id === id),
      getPuzzle: (id) => config.puzzles.find((p) => p.id === id),
      getJournalTitle: (id) =>
        config.journalEntries.find((j) => j.id === id)?.title ?? id,
      canTriggerFinal: () => items.has("CLE_SAINT_PIERRE"),
      triggerFinal: () => setScreen("final")
    }),
    [
      screen,
      chapterId,
      zoneId,
      puzzleId,
      codexOpen,
      inventoryOpen,
      config,
      solvedPuzzles,
      unlockedZones,
      unlockedPuzzles,
      items,
      journalEntries
    ]
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useGame() {
  const c = useContext(Ctx);
  if (!c) throw new Error("GameContext missing");
  return c;
}
