import React from "react";

type Enemy = { type: string; isTarget: boolean };
type Wave = {
  enemies: Enemy[];
  requiredHitsOnTargets: number;
  maxCollateralHits: number;
  durationMs: number;
};
type Data = { waves: Wave[] };

type Spawned = Enemy & { id: number; x: number; y: number; vx: number; vy: number };

export function TargetShootPuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [running, setRunning] = React.useState(false);
  const [objs, setObjs] = React.useState<Spawned[]>([]);
  const [hits, setHits] = React.useState(0);
  const [badHits, setBadHits] = React.useState(0);
  const [timer, setTimer] = React.useState(0);

  React.useEffect(() => {
    if (!running) return;
    let id = 0;
    const spawns: Spawned[] = [];
    const wave = data.waves[0];
    wave.enemies.forEach((e) => {
      spawns.push({
        ...e,
        id: id++,
        x: Math.random() * 90,
        y: Math.random() * 60,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4
      });
    });
    setObjs(spawns);
    setHits(0);
    setBadHits(0);
    setTimer(0);

    const interval = setInterval(() => {
      setTimer((t) => t + 16);
      setObjs((prev) =>
        prev.map((o) => {
          let nx = o.x + o.vx,
            ny = o.y + o.vy;
          if (nx < 0 || nx > 95) o.vx *= -1;
          if (ny < 0 || ny > 65) o.vy *= -1;
          nx = Math.max(0, Math.min(95, nx));
          ny = Math.max(0, Math.min(65, ny));
          return { ...o, x: nx, y: ny };
        })
      );
    }, 16);

    const killer = setTimeout(() => {
      clearInterval(interval);
      const ok =
        hits >= wave.requiredHitsOnTargets && badHits <= wave.maxCollateralHits;
      if (ok) onSuccess();
      setRunning(false);
    }, wave.durationMs);

    return () => {
      clearTimeout(killer);
      clearInterval(interval);
    };
  }, [running, data, hits, badHits, onSuccess]);

  const shoot = (id: number) => {
    const e = objs.find((o) => o.id === id);
    if (!e) return;
    if (e.isTarget) setHits((h) => h + 1);
    else setBadHits((b) => b + 1);
    setObjs((prev) => prev.filter((o) => o.id !== id));
  };

  const wave = data.waves[0];

  return (
    <div>
      <div className="card" style={{ position: "relative", height: 320, overflow: "hidden" }}>
        {!running && (
          <div className="center-card" style={{ position: "absolute", inset: 12 }}>
            <p className="small">
              Clique les espions (symbole clé). Évite les autres.
            </p>
            <button className="btn primary" onClick={() => setRunning(true)}>
              Démarrer
            </button>
          </div>
        )}
        {objs.map((o) => (
          <button
            key={o.id}
            onClick={() => shoot(o.id)}
            style={{
              position: "absolute",
              left: `${o.x}%`,
              top: `${o.y}%`,
              transform: "translate(-50%,-50%)",
              padding: "8px 10px",
              borderRadius: 999,
              border: "1px solid #24334f",
              background: o.isTarget
                ? "linear-gradient(90deg,#fcd34d,#f97316)"
                : "#132037",
              color: o.isTarget ? "#2a1200" : "#bcd0ff",
              cursor: "crosshair"
            }}
          >
            {o.isTarget ? "🔑" : "🛡️"}
          </button>
        ))}
      </div>
      <div style={{ marginTop: 8 }} className="small">
        Cibles à atteindre: {wave.requiredHitsOnTargets} • Tolérance erreurs:{" "}
        {wave.maxCollateralHits} • Touchés: {hits} / Fautes: {badHits} • Temps:{" "}
        {(timer / 1000).toFixed(1)}s
      </div>
    </div>
  );
}
