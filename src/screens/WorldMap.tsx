import { useGame } from "../engine/GameContext";

export function WorldMap() {
  const g = useGame();
  return (
    <div className="card" style={{ maxWidth: 1000, margin: "0 auto" }}>
      <h2>Carte de Genève 1602</h2>
      <p className="small">
        Choisis un chapitre puis une zone. Les zones verrouillées s’ouvriront via tes actions.
      </p>
      <div className="hr" />
      <div className="grid cols-3">
        {g.config.chapters.map((ch) => (
          <div className="card" key={ch.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0 }}>{ch.title}</h3>
              <button className="btn" onClick={() => g.openChapter(ch.id)}>
                Brief
              </button>
            </div>
            <p className="small">{ch.description}</p>
            <div className="grid" style={{ gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
              {ch.zoneIds.map((zid) => {
                const z = g.getZone(zid)!;
                const unlocked = g.unlockedZones.has(zid);
                return (
                  <button
                    key={zid}
                    className="btn"
                    disabled={!unlocked}
                    onClick={() => g.openZone(zid)}
                    style={{ opacity: unlocked ? 1 : 0.4 }}
                  >
                    {z.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
