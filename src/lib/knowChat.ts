export interface AskResult { answer: string; sources?: string[] }
export interface AskConfig { endpoint: string; anonKey: string; fetchImpl?: typeof fetch }

export async function askFintutto(question: string, cfg: AskConfig): Promise<AskResult> {
  const q = question.trim();
  if (!q) throw new Error("leere Frage");
  const f = cfg.fetchImpl ?? fetch;
  const res = await f(cfg.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${cfg.anonKey}`,
      "apikey": cfg.anonKey,
    },
    body: JSON.stringify({ question: q, context: "all" }),
  });
  if (!res.ok) throw new Error(`know-angel ${res.status}`);
  const data = await res.json();
  return { answer: data.answer ?? data.reply ?? "", sources: data.sources };
}
