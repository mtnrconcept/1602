import React from "react";

type Piece = { id: string; targetSlot: string };
type Data = { slots: string[]; pieces: Piece[] };

export function VisualAssemblyPuzzle({
  data,
  onSuccess
}: {
  data: Data;
  onSuccess: () => void;
}) {
  const [assigned, setAssigned] = React.useState<Record<string, string>>({});
  const unassignedPieces = data.pieces.filter((p) => !Object.values(assigned).includes(p.id));

  const place = (slot: string, pieceId: string) => {
    setAssigned((prev) => ({ ...prev, [slot]: pieceId }));
  };

  const validate = () => {
    const ok = data.pieces.every((p) => assigned[p.targetSlot] === p.id);
    if (ok) onSuccess();
  };

  return (
    <div>
      <div className="grid cols-2">
        <div className="card">
          <h4>Pièces</h4>
          <div className="grid">
            {unassignedPieces.map((p) => (
              <button
                className="btn"
                key={p.id}
                onClick={() => navigator.clipboard.writeText(p.id)}
              >
                {p.id} <span className="small"> (copié)</span>
              </button>
            ))}
          </div>
          <p className="small">Clique pour copier l’ID, puis colle-le dans un slot.</p>
        </div>
        <div className="card">
          <h4>Slots</h4>
          <div className="grid cols-2">
            {data.slots.map((s) => (
              <div key={s} className="card">
                <div className="small">
                  Slot: <span className="mono">{s}</span>
                </div>
                <input
                  placeholder="id de pièce…"
                  value={assigned[s] ?? ""}
                  onChange={(e) => place(s, e.target.value)}
                  className="mono"
                  style={{
                    width: "100%",
                    padding: "8px",
                    borderRadius: 8,
                    background: "#0d1629",
                    color: "#e6eefb",
                    border: "1px solid #1e2a42"
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <button className="btn primary" onClick={validate}>
          Valider l’assemblage
        </button>
      </div>
    </div>
  );
}
