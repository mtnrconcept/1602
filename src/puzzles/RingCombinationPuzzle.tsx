import React from "react";

type Data = {
  rings: string[][];
  solution: string[];
};

export function RingCombinationPuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [rings, setRings] = React.useState(data.rings.map(() => 0));

  const validate = () => {
    const ok = rings.every((sel, i) => data.rings[i][sel] === data.solution[i]);
    if (ok) onSuccess();
  };

  return (
    <div className="grid cols-3">
      {data.rings.map((opts, i) => (
        <div className="card" key={i}>
          <div className="small">Anneau {i + 1}</div>
          <select
            value={rings[i]}
            onChange={(e) =>
              setRings((prev) => {
                const next = [...prev];
                next[i] = +e.target.value;
                return next;
              })
            }
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: 8,
              background: "#0d1629",
              color: "#e6eefb",
              border: "1px solid #1e2a42"
            }}
          >
            {opts.map((o, idx) => (
              <option key={idx} value={idx}>
                {o}
              </option>
            ))}
          </select>
        </div>
      ))}
      <div style={{ gridColumn: "1/-1" }}>
        <button className="btn primary" onClick={validate}>
          Valider
        </button>
      </div>
    </div>
  );
}
