import React from "react";

type Data = {
  grid: { width: number; height: number; start: [number, number]; end: [number, number] };
  path: [number, number][];
  soundCues: { correctStep: string; wrongStep: string };
  maxErrors: number;
};

export function AudioMazePuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [pos, setPos] = React.useState<[number, number]>(data.grid.start);
  const [stepIdx, setStepIdx] = React.useState(0);
  const [errors, setErrors] = React.useState(0);
  const [cue, setCue] = React.useState<string>("");

  const move = (dx: number, dy: number) => {
    const nx: [number, number] = [pos[0] + dx, pos[1] + dy];
    if (
      nx[0] < 0 ||
      nx[0] >= data.grid.width ||
      nx[1] < 0 ||
      nx[1] >= data.grid.height
    )
      return;
    setPos(nx);
    const expected = data.path[stepIdx + 1];
    if (!expected) return;
    const correct = expected[0] === nx[0] && expected[1] === nx[1];
    if (correct) {
      setStepIdx((i) => i + 1);
      setCue(data.soundCues.correctStep);
    } else {
      setErrors((e) => e + 1);
      setCue(data.soundCues.wrongStep);
    }
  };

  React.useEffect(() => {
    if (stepIdx === data.path.length - 1) onSuccess();
  }, [stepIdx, data.path.length, onSuccess]);

  React.useEffect(() => {
    if (errors > data.maxErrors) setCue("Trop d’erreurs… tu te perds.");
  }, [errors, data.maxErrors]);

  return (
    <div>
      <div className="card">
        <div className="small">
          Position: {pos[0]},{pos[1]} • Étape: {stepIdx}/{data.path.length - 1} • Erreurs:{" "}
          {errors}/{data.maxErrors}
        </div>
        <div className="grid cols-3" style={{ marginTop: 8 }}>
          <span />
          <button className="btn" onClick={() => move(0, -1)}>
            ↑
          </button>
          <span />
          <button className="btn" onClick={() => move(-1, 0)}>
            ←
          </button>
          <span />
          <button className="btn" onClick={() => move(1, 0)}>
            →
          </button>
          <span />
          <button className="btn" onClick={() => move(0, 1)}>
            ↓
          </button>
          <span />
        </div>
      </div>
      {cue && (
        <p className="small" style={{ marginTop: 8 }}>
          {cue}
        </p>
      )}
      <p className="small">Suis les 🔔, évite les 💧.</p>
    </div>
  );
}
