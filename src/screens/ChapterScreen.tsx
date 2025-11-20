import { useGame } from "../engine/GameContext";

export function ChapterScreen() {
  const g = useGame();
  const ch = g.chapterId ? g.getChapter(g.chapterId) : undefined;
  if (!ch) return <div className="center-card">Chapitre introuvable.</div>;
  return (
    <div className="card" style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2>{ch.title}</h2>
      <p>{ch.description}</p>
      <div className="hr" />
      <h3>Zones</h3>
      <div className="grid cols-2">
        {ch.zoneIds.map((zid) => {
          const z = g.getZone(zid)!;
          const unlocked = g.unlockedZones.has(zid);
          return (
            <div className="card" key={zid}>
              <h4 style={{ margin: "4px 0" }}>{z.name}</h4>
              <p className="small">{z.description}</p>
              <button
                className="btn primary"
                disabled={!unlocked}
                onClick={() => g.openZone(zid)}
                style={{ opacity: unlocked ? 1 : 0.4 }}
              >
                {unlocked ? "Entrer" : "Verrouillé"}
              </button>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16 }}>
        <button className="btn" onClick={g.goMap}>
          Retour carte
        </button>
      </div>
    </div>
  );
}
