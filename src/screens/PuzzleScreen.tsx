import { useGame } from "../engine/GameContext";
import { PuzzleRenderer } from "../engine/PuzzleRenderer";

export function PuzzleScreen() {
  const g = useGame();
  const p = g.puzzleId ? g.getPuzzle(g.puzzleId) : undefined;
  if (!p) {
    return (
      <div className="center-card">
        <p>Énigme introuvable.</p>
        <button className="btn" onClick={() => g.openZone(g.zoneId!)}>
          Retour zone
        </button>
      </div>
    );
  }
  return (
    <div className="card" style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2>{p.title}</h2>
      <p className="small">{p.description}</p>
      <div className="hr" />
      <PuzzleRenderer puzzle={p} />
      <div style={{ marginTop: 16 }}>
        <button className="btn" onClick={() => g.openZone(p.zoneId)}>
          Quitter
        </button>
      </div>
    </div>
  );
}
