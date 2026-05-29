import { describe, it, expect, vi } from "vitest";
import { askFintutto } from "../src/lib/knowChat";

const cfg = (fetchImpl: typeof fetch) => ({ endpoint: "https://x/know-angel", anonKey: "anon", fetchImpl });

describe("askFintutto", () => {
  it("wirft bei leerer Frage", async () => {
    await expect(askFintutto("  ", cfg(vi.fn() as any))).rejects.toThrow();
  });
  it("postet Frage und gibt answer zurück", async () => {
    const fx = vi.fn(async () => new Response(JSON.stringify({ answer: "hallo" }), { status: 200 }));
    const r = await askFintutto("was ist fintutto?", cfg(fx as any));
    expect(r.answer).toBe("hallo");
    expect(fx).toHaveBeenCalledOnce();
  });
  it("wirft bei non-200", async () => {
    const fx = vi.fn(async () => new Response("err", { status: 500 }));
    await expect(askFintutto("x", cfg(fx as any))).rejects.toThrow("know-angel 500");
  });
});
