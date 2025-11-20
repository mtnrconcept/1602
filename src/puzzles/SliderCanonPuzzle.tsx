import React from "react";

type Data = {
  validRange: { angle: [number, number]; charge: [number, number]; delay: [number, number] };
  maxAttemptsBeforeHint?: number;
};

export function SliderCanonPuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [angle, setAngle] = React.useState(30);
  const [charge, setCharge] = React.useState(60);
  const [delay, setDelay] = React.useState(1.0);
  const [attempts, setAttempts] = React.useState(0);
  const [hint, setHint] = React.useState<string | undefined>(undefined);

  const inRange = (v: number, [a, b]: [number, number]) => v >= a && v <= b;

  const fire = () => {
    const ok =
      inRange(angle, data.validRange.angle) &&
      inRange(charge, data.validRange.charge) &&
      inRange(delay, data.validRange.delay);
    if (ok) return onSuccess();
    const a = attempts + 1;
    setAttempts(a);
    if (data.maxAttemptsBeforeHint && a >= data.maxAttemptsBeforeHint) {
      setHint("Indice : angle moyen, charge soutenue, cadence prudente.");
    }
  };

  return (
    <div className="grid">
      <label>Angle : {angle}°</label>
      <input type="range" min={10} max={60} value={angle} onChange={(e) => setAngle(+e.target.value)} />
      <label>Charge : {charge}%</label>
      <input type="range" min={10} max={100} value={charge} onChange={(e) => setCharge(+e.target.value)} />
      <label>Délai : {delay.toFixed(2)} s</label>
      <input
        type="range"
        min={50}
        max={250}
        value={delay * 100}
        onChange={(e) => setDelay(+e.target.value / 100)}
      />
      <div>
        <button className="btn primary" onClick={fire}>
          Tirer
        </button>
        {hint && (
          <span className="small" style={{ marginLeft: 10, color: "#fcd34d" }}>
            {hint}
          </span>
        )}
      </div>
    </div>
  );
}
