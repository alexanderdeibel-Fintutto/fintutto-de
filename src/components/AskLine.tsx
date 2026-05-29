import { useState } from "react";
import { askFintutto } from "../lib/knowChat";

const CHIPS = [
  "Wie baut ihr eine App agentisch?",
  "Welche Apps sind live?",
  "Was war der letzte Milestone?",
];

export default function AskLine() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(q: string) {
    const trimmed = q.trim();
    if (!trimmed || loading) return;
    setQuestion(trimmed);
    setLoading(true);
    setAnswer(null);
    setError(null);
    try {
      const result = await askFintutto(trimmed, {
        endpoint: import.meta.env.PUBLIC_KNOW_ANGEL_URL,
        anonKey: import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
      });
      setAnswer(result.answer);
    } catch (e) {
      setError("Keine Antwort — bitte später nochmal versuchen.");
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") submit(question);
  }

  return (
    <>
      <div className="ask">
        <span className="pr">&gt;</span>
        <input
          className="ask-input"
          placeholder="fragen sie fintutto alles — produkte, methode, milestones…"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKey}
          disabled={loading}
        />
        <button className="send" onClick={() => submit(question)} disabled={loading}>
          {loading ? "…" : "fragen ↵"}
        </button>
      </div>
      <div className="chips">
        {CHIPS.map((chip) => (
          <button key={chip} className="chip" onClick={() => { setQuestion(chip); submit(chip); }}>
            {chip}
          </button>
        ))}
      </div>
      <div className="ask-hint">// echter Chat — antwortet aus Blog + Wissensbasis (know). Das Medium ist die Botschaft.</div>
      {loading && <div className="ask-loading">// denkt nach…</div>}
      {answer && <div className="ask-answer">{answer}</div>}
      {error && <div className="ask-loading" style={{ color: "var(--amber)" }}>{error}</div>}
    </>
  );
}
