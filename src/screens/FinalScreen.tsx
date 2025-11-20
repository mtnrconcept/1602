import { useGame } from "../engine/GameContext";

export function FinalScreen() {
  const g = useGame();
  if (!g.canTriggerFinal()) {
    return (
      <div className="center-card">
        <h2>Il manque encore la clé…</h2>
        <p>
          Récupère la <span className="mono">CLE_SAINT_PIERRE</span> pour activer le choix final.
        </p>
        <button className="btn" onClick={g.goMap}>
          Retour carte
        </button>
      </div>
    );
  }
  return (
    <div className="card" style={{ maxWidth: 800, margin: "0 auto" }}>
      <h2>Remparts – Choix de Genève</h2>
      <p className="small">
        Les Savoyards escaladent. La clé s’insère dans le pylône de commandement.
      </p>
      <div className="grid cols-3" style={{ marginTop: 12 }}>
        <button className="btn">Verrouiller toutes les portes</button>
        <button className="btn ok">Déclencher signal lumineux & sonore (fin canonique)</button>
        <button className="btn">Détourner vers un piège</button>
      </div>
      <div className="hr" />
      <p className="small">Rejouable à l’infini selon les branches que tu souhaites coder.</p>
      <button className="btn" onClick={g.goMap}>
        Retour carte
      </button>
    </div>
  );
}
