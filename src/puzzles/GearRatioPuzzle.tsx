import React from "react";

type Gear = { id: string; teeth: number };
type Data = {
  grandGearTeeth: number;
  gears: Gear[];
  targetRatio: number;
  tolerance: number;
};

export function GearRatioPuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [sel, setSel] = React.useState<string>(data.gears[0]?.id ?? "");

  const validate = () => {
    const g = data.gears.find((x) => x.id === sel);
    if (!g) return;
    const R = data.grandGearTeeth / g.teeth;
    const ok = Math.abs(R - data.targetRatio) <= data.tolerance;
    if (ok) onSuccess();
  };

  return (
    <div className="grid cols-2">
      <div className="card">
        <div className="small">Grand engrenage : {data.grandGearTeeth} dents</div>
        <div className="small">Objectif : rapport {data.targetRatio}:1</div>
        <div className="hr" />
        <label>Dernier engrenage</label>
        <select
          value={sel}
          onChange={(e) => setSel(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: 8,
            background: "#0d1629",
            color: "#e6eefb",
            border: "1px solid #1e2a42"
          }}
        >
          {data.gears.map((g) => (
            <option key={g.id} value={g.id}>
              {g.id} – {g.teeth} dents
            </option>
          ))}
        </select>
        <div style={{ marginTop: 10 }}>
          <button className="btn primary" onClick={validate}>
            Valider
          </button>
        </div>
      </div>
      <div className="card">
        <p className="small">
          Rappel : <span className="mono">R = dents_grand / dents_dernier</span>. Choisis le pignon
          adéquat pour obtenir le ratio cible.
        </p>
      </div>
    </div>
  );
}
