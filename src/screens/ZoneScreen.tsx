import { useGame } from "../engine/GameContext";

export function ZoneScreen() {
  const g = useGame();
  const z = g.zoneId ? g.getZone(g.zoneId) : undefined;
  if (!z) return <div className="center-card">Zone introuvable.</div>;
  const puzzles = (z.puzzleIds ?? [])
    .map((pid) => g.getPuzzle(pid)!)
    .filter(Boolean);
  return (
    <div className="card" style={{ maxWidth: 950, margin: "0 auto" }}>
      <h2>{z.name}</h2>
      <p className="small">{z.description}</p>
      <div className="hr" />
      <h3>Énigmes</h3>
      <div className="grid cols-2">
        {puzzles.map((p) => {
          const solved = g.solvedPuzzles.has(p.id);
          const unlocked =
            g.unlockedPuzzles.has(p.id) || p.id === puzzles[0]?.id || g.unlockedZones.has(z.id);
          return (
            <div className="card" key={p.id}>
              <h4 style={{ margin: "6px 0" }}>{p.title}</h4>
              <p className="small">{p.description}</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                <span className="badge">{p.type}</span>
                {solved && <span className="badge">✔ Résolu</span>}
              </div>
              <div style={{ marginTop: 10 }}>
                <button
                  className="btn primary"
                  disabled={!unlocked || solved}
                  onClick={() => g.openPuzzle(p.id)}
                  style={{ opacity: unlocked && !solved ? 1 : 0.4 }}
                >
                  {solved ? "Terminé" : "Lancer"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16 }}>
        <button className="btn" onClick={() => g.openChapter(z.chapterId)}>
          Retour chapitre
        </button>
      </div>
    </div>
  );
}
