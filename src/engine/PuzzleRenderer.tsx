import { useGame } from "./GameContext";
import type { BasePuzzleConfig } from "../game/gameSchema";
import { TextOrderPuzzle } from "../puzzles/TextOrderPuzzle";
import { VisualAssemblyPuzzle } from "../puzzles/VisualAssemblyPuzzle";
import { SliderCanonPuzzle } from "../puzzles/SliderCanonPuzzle";
import { MapPlacementPuzzle } from "../puzzles/MapPlacementPuzzle";
import { DialoguePuzzle } from "../puzzles/DialoguePuzzle";
import { RingCombinationPuzzle } from "../puzzles/RingCombinationPuzzle";
import { TangramPuzzle } from "../puzzles/TangramPuzzle";
import { TargetShootPuzzle } from "../puzzles/TargetShootPuzzle";
import { AudioMazePuzzle } from "../puzzles/AudioMazePuzzle";
import { GearRatioPuzzle } from "../puzzles/GearRatioPuzzle";

export function PuzzleRenderer({ puzzle }: { puzzle: BasePuzzleConfig }) {
  const g = useGame();
  const onSuccess = () => g.completePuzzle(puzzle);

  switch (puzzle.type) {
    case "TEXT_ORDER":
      return <TextOrderPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "VISUAL_ASSEMBLY":
      return <VisualAssemblyPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "SLIDER_CANON":
      return <SliderCanonPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "MAP_PLACEMENT":
      return <MapPlacementPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "DIALOGUE":
      return <DialoguePuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "RING_COMBINATION":
      return <RingCombinationPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "TANGRAM":
      return <TangramPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "TARGET_SHOOT":
      return <TargetShootPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "AUDIO_MAZE":
      return <AudioMazePuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    case "GEAR_RATIO":
      return <GearRatioPuzzle data={puzzle.data as any} onSuccess={onSuccess} />;
    default:
      return <div>Type d’énigme non géré.</div>;
  }
}
