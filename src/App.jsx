import { useEffect, useState } from "react";
import "./App.css";

const TYPES = ["feat", "fix", "refactor", "style", "docs", "chore", "test"];

function detectType(text) {
  const value = text.toLowerCase();

  if (value.includes("arreg") || value.includes("fix") || value.includes("bug") || value.includes("error")) return "fix";
  if (value.includes("readme") || value.includes("doc")) return "docs";
  if (value.includes("test")) return "test";
  if (value.includes("refactor")) return "refactor";
  if (value.includes("css") || value.includes("style") || value.includes("estilo")) return "style";

  return "feat";
}

function cleanText(text) {
  return text
    .toLowerCase()
    .replace(/agregué|agregue|agregar|sumé|sume/g, "add")
    .replace(/arreglé|arregle|corregí|corregi|fixeé|fixee/g, "fix")
    .replace(/cambié|cambie/g, "update")
    .replace(/el |la |los |las |un |una /g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function generateCommit(text) {
  if (!text.trim()) return "";

  const type = detectType(text);
  const cleaned = cleanText(text);

  return `${type}: ${cleaned}`;
}

export default function App() {
  const [changes, setChanges] = useState("");
  const [commit, setCommit] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("commit-history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  function handleGenerate() {
    const result = generateCommit(changes);
    setCommit(result);

    if (!result) return;

    const nextHistory = [result, ...history].slice(0, 5);
    setHistory(nextHistory);
    localStorage.setItem("commit-history", JSON.stringify(nextHistory));
  }

  async function handleCopy() {
    if (!commit) return;
    await navigator.clipboard.writeText(commit);
  }

  return (
    <main className="app">
      <section className="card">
        <p className="eyebrow">AI Learning Project #1</p>
        <h1>Commit Message Generator</h1>
        <p className="description">
          Convert messy change descriptions into clean Conventional Commit messages.
        </p>

        <label htmlFor="changes">Describe your changes</label>
        <textarea
          id="changes"
          value={changes}
          onChange={(event) => setChanges(event.target.value)}
          placeholder="Example: arreglé el header mobile y agregué autoplay al slider"
        />

        <div className="actions">
          <button onClick={handleGenerate}>Generate commit</button>
          <button className="secondary" onClick={handleCopy} disabled={!commit}>
            Copy
          </button>
        </div>

        {commit && (
          <div className="result">
            <span>Result</span>
            <code>{commit}</code>
          </div>
        )}

        {history.length > 0 && (
          <div className="history">
            <h2>History</h2>
            {history.map((item) => (
              <button key={item} onClick={() => setCommit(item)}>
                {item}
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}