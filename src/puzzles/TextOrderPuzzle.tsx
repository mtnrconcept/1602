import React from "react";

export interface TextOrderData {
  fragments: string[];
  expectedOrder: number[];
  maxAttemptsBeforeHint?: number;
}

export function TextOrderPuzzle({
  data,
  onSuccess
}: {
  data: TextOrderData;
  onSuccess: () => void;
}) {
  const [order, setOrder] = React.useState<number[]>(data.fragments.map((_, i) => i));
  const [attempts, setAttempts] = React.useState(0);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const move = (idx: number, dir: "up" | "down") => {
    const t = idx + (dir === "up" ? -1 : 1);
    if (t < 0 || t >= order.length) return;
    const next = [...order];
    [next[idx], next[t]] = [next[t], next[idx]];
    setOrder(next);
  };

  const validate = () => {
    const ok = order.every((v, i) => v === data.expectedOrder[i]);
    if (ok) return onSuccess();
    const a = attempts + 1;
    setAttempts(a);
    if (data.maxAttemptsBeforeHint && a >= data.maxAttemptsBeforeHint) {
      setFeedback("Indice : adresse → vigilance → menace → durée.");
    } else {
      setFeedback("Ce n’est pas l’ordre naturel d’une proclamation.");
    }
  };

  return (
    <div>
      <div className="grid">
        {order.map((idx, i) => (
          <div className="card" key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div className="badge">{i + 1}</div>
            <div style={{ flex: 1 }}>{data.fragments[idx]}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <button className="btn" onClick={() => move(i, "up")} disabled={i === 0}>
                ↑
              </button>
              <button
                className="btn"
                onClick={() => move(i, "down")}
                disabled={i === order.length - 1}
              >
                ↓
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button className="btn primary" onClick={validate}>
          Valider
        </button>
      </div>
      {feedback && (
        <p className="small" style={{ color: "#fca5a5" }}>
          {feedback}
        </p>
      )}
    </div>
  );
}
