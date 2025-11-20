import React from "react";

type Question = {
  q: string;
  answers: { text: string; suspicion: number; key: boolean }[];
};

type Data = {
  questions: Question[];
  maxSuspicion: number;
};

export function DialoguePuzzle({ data, onSuccess }: { data: Data; onSuccess: () => void }) {
  const [idx, setIdx] = React.useState(0);
  const [susp, setSusp] = React.useState(0);
  const [keys, setKeys] = React.useState(0);

  const pick = (a: { text: string; suspicion: number; key: boolean }) => {
    setSusp((s) => s + a.suspicion);
    if (a.key) setKeys((k) => k + 1);
    setIdx((i) => i + 1);
  };

  React.useEffect(() => {
    if (idx >= data.questions.length) {
      if (susp <= data.maxSuspicion && keys > 0) onSuccess();
    }
  }, [idx, susp, keys, data, onSuccess]);

  if (idx >= data.questions.length) {
    return (
      <p className="small">
        Tu as fini de questionner.{" "}
        {susp <= data.maxSuspicion && keys > 0
          ? "On te confie un mot de passe…"
          : "Les soupçons montent : tu n’obtiens rien."}
      </p>
    );
  }

  const q = data.questions[idx];

  return (
    <div>
      <p>
        <strong>{q.q}</strong>
      </p>
      <div className="grid">
        {q.answers.map((a, i) => (
          <button key={i} className="btn" onClick={() => pick(a)}>
            {a.text}
          </button>
        ))}
      </div>
      <div className="hr" />
      <p className="small">
        Suspicion : {susp}/{data.maxSuspicion} • Indices obtenus : {keys}
      </p>
    </div>
  );
}
