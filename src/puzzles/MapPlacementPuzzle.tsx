import React from "react";

type Data = {
  slots: string[];
  militiaCount: number;
  optimalSlots: string[];
};

export function MapPlacementPuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [placements, setPlacements] = React.useState<string[]>([]);

  const toggleSlot = (s: string) => {
    setPlacements((prev) => {
      if (prev.includes(s)) return prev.filter((x) => x !== s);
      if (prev.length >= data.militiaCount) return prev;
      return [...prev, s];
    });
  };

  const validate = () => {
    const setA = new Set(placements);
    const ok = data.optimalSlots.every((s) => setA.has(s)) && setA.size === data.militiaCount;
    if (ok) onSuccess();
  };

  return (
    <div>
      <p className="small">Place {data.militiaCount} groupes. (Clique pour (dé)sélectionner)</p>
      <div className="grid cols-3">
        {data.slots.map((s) => {
          const active = placements.includes(s);
          return (
            <button
              key={s}
              className={`btn ${active ? "primary" : ""}`}
              onClick={() => toggleSlot(s)}
            >
              {s}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 12 }}>
        <button className="btn primary" onClick={validate}>
          Valider
        </button>
        <span className="small" style={{ marginLeft: 10 }}>
          Sélection : {placements.join(", ") || "—"}
        </span>
      </div>
    </div>
  );
}
