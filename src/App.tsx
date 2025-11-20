import { GameProvider, useGame } from "./engine/GameContext";
import { WorldMap } from "./screens/WorldMap";
import { ChapterScreen } from "./screens/ChapterScreen";
import { ZoneScreen } from "./screens/ZoneScreen";
import { PuzzleScreen } from "./screens/PuzzleScreen";
import { FinalScreen } from "./screens/FinalScreen";
import "./styles.css";

function Shell() {
  const g = useGame();
  return (
    <div className="app-wrap">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">🗝️</span>
          <span className="brand-title">La Clé de la Mère Royaume</span>
        </div>
        <div className="top-actions">
          <button onClick={g.goHome} className="btn ghost">Accueil</button>
          <button onClick={g.goMap} className="btn ghost">Carte</button>
          <button onClick={g.toggleCodex} className="btn ghost">Journal</button>
          <button onClick={g.toggleInventory} className="btn ghost">Inventaire</button>
        </div>
      </header>
      <main className="viewport">
        {g.screen === "splash" && (
          <div className="center-card">
            <h1>Genève, 11–12 décembre 1602</h1>
            <p>Un complot savoyard vise la grande clé de Saint-Pierre. Tu es l’apprenti canonnier-messager : retrouve la clé, déjoue l’assaut, sauve la cité.</p>
            <button className="btn primary" onClick={g.startGame}>Commencer</button>
          </div>
        )}
        {g.screen === "home" && (
          <div className="center-card">
            <h2>Nouvelle partie</h2>
            <p>Prologue rapide, puis libre accès à la carte 1602.</p>
            <button className="btn primary" onClick={g.goMap}>Aller à la carte</button>
          </div>
        )}
        {g.screen === "map" && <WorldMap />}
        {g.screen === "chapter" && <ChapterScreen />}
        {g.screen === "zone" && <ZoneScreen />}
        {g.screen === "puzzle" && <PuzzleScreen />}
        {g.screen === "final" && <FinalScreen />}
      </main>
      {g.codexOpen && (
        <div className="overlay" onClick={g.toggleCodex}>
          <div className="side-panel" onClick={(e) => e.stopPropagation()}>
            <h3>Journal & Codex</h3>
            <ul className="list">
              {Array.from(g.journalEntries).map((id) => (
                <li key={id}>{g.getJournalTitle(id)}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {g.inventoryOpen && (
        <div className="overlay" onClick={g.toggleInventory}>
          <div className="side-panel" onClick={(e) => e.stopPropagation()}>
            <h3>Inventaire</h3>
            {Array.from(g.items).length === 0 ? (
              <p>Aucun objet pour le moment.</p>
            ) : (
              <ul className="list">
                {Array.from(g.items).map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  );
}
