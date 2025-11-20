import React from "react";

type Piece = { id: string; targetX: number; targetY: number; targetRotation: number };
type Data = { pieces: Piece[]; positionTolerance: number; rotationTolerance: number };

export function TangramPuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [placed, setPlaced] = React.useState<Record<string, { x: number; y: number; r: number }>>(
    Object.fromEntries(data.pieces.map((p) => [p.id, { x: 50, y: 50, r: 0 }]))
  );

  const setVal = (id: string, key: "x" | "y" | "r", v: number) => {
    setPlaced((prev) => ({ ...prev, [id]: { ...prev[id], [key]: v } }));
  };

  const validate = () => {
    const ok = data.pieces.every((p) => {
      const cur = placed[p.id];
      const posOK =
        Math.hypot(cur.x - p.targetX, cur.y - p.targetY) <= data.positionTolerance;
      const rotOK =
        Math.abs(((cur.r - p.targetRotation + 360) % 360)) <= data.rotationTolerance;
      return posOK && rotOK;
    });
    if (ok) onSuccess();
  };

  return (
    <div className="grid cols-3">
      {data.pieces.map((p) => {
        const cur = placed[p.id];
        return (
          <div key={p.id} className="card">
            <div className="small">
              <strong>{p.id}</strong>
            </div>
            <label>X: {cur.x}</label>
            <input
              type="range"
              min={0}
              max={300}
              value={cur.x}
              onChange={(e) => setVal(p.id, "x", +e.target.value)}
            />
            <label>Y: {cur.y}</label>
            <input
              type="range"
              min={0}
              max={300}
              value={cur.y}
              onChange={(e) => setVal(p.id, "y", +e.target.value)}
            />
            <label>Rotation: {cur.r}°</label>
            <input
              type="range"
              min={0}
              max={359}
              value={cur.r}
              onChange={(e) => setVal(p.id, "r", +e.target.value)}
            />
            <div className="small">
              Cible: ({p.targetX},{p.targetY}) / {p.targetRotation}°
            </div>
          </div>
        );
      })}
      <div style={{ gridColumn: "1/-1" }}>
        <button className="btn primary" onClick={validate}>
          Valider l’assemblage
        </button>
      </div>
    </div>
  );
}
