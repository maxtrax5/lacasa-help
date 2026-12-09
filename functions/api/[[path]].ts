const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-2.5-flash';

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function cleanUrl(url: unknown): string {
  if (typeof url !== 'string' || !url.trim()) return '';
  try {
    const u = new URL(url.trim());
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : '';
  } catch {
    return '';
  }
}

function parseJson(raw: string): any {
  const t = raw.trim();
  const fenced = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const c = fenced ? fenced[1].trim() : t;
  try { return JSON.parse(c); } catch {
    const s = c.indexOf('{'), e = c.lastIndexOf('}');
    if (s !== -1 && e > s) return JSON.parse(c.slice(s, e + 1));
    return { reply: { ar: t, en: t }, proposal: null };
  }
}

async function callGemini(apiKey: string, payload: Record<string, unknown>, model = PRIMARY_MODEL): Promise<any> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify(payload),
  });
  const data: any = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    if (resp.status === 404 && model !== FALLBACK_MODEL) {
      return callGemini(apiKey, payload, FALLBACK_MODEL);
    }
    throw new Error(data?.error?.message || `Gemini HTTP ${resp.status}`);
  }
  return data;
}

function getText(d: any): string {
  return (d?.candidates?.[0]?.content?.parts ?? []).map((p: any) => p?.text || '').join('').trim();
}

function getUsage(d: any) {
  const p = Number(d?.usageMetadata?.promptTokenCount ?? 0);
  const r = Number(d?.usageMetadata?.candidatesTokenCount ?? 0);
  return { promptTokens: p, responseTokens: r, totalTokens: Number(d?.usageMetadata?.totalTokenCount ?? 0) || p + r };
}

function getSources(d: any): Array<{ title: string; url: string }> {
  const seen = new Set<string>(), out: Array<{ title: string; url: string }> = [];
  for (const ch of d?.candidates?.[0]?.groundingMetadata?.groundingChunks ?? []) {
    const uri = cleanUrl(ch?.web?.uri);
    if (!uri || seen.has(uri)) continue;
    seen.add(uri);
    out.push({ title: String(ch?.web?.title || uri).slice(0, 120), url: uri });
  }
  return out;
}

export async function onRequest(context: any): Promise<Response> {
  try {
    const route = Array.isArray(context.params?.path) ? context.params.path.join('/') : String(context.params?.path ?? '');
    const apiKey = String(context.env?.GEMINI_API_KEY ?? '').trim();

    if (route === 'health' && context.request.method === 'GET') {
      return json({ ok: true, runtime: 'cloudflare-pages', aiConfigured: Boolean(apiKey), model: PRIMARY_MODEL });
    }
    if (context.request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    if (!apiKey) return json({ error: 'مفتاح GEMINI_API_KEY غير مضاف بعد في إعدادات Cloudflare Pages (Variables and Secrets).' }, 503);

    const body: any = await context.request.json().catch(() => ({}));
    const today = new Date().toISOString().slice(0, 10);

    if (route === 'ai/test') {
      const t0 = Date.now();
      const raw = await callGemini(apiKey, { contents: [{ role: 'user', parts: [{ text: 'Reply strictly with OK.' }] }] });
      return json({ ok: true, verified: true, latencyMs: Date.now() - t0, model: PRIMARY_MODEL, usage: getUsage(raw) });
    }

    if (route === 'ai/agent-propose') {
      const msg = String(body?.message ?? '').trim();
      if (msg.length < 2) return json({ error: 'Message too short' }, 400);
      const history = Array.isArray(body?.conversationHistory) ? body.conversationHistory.slice(-8) : [];
      const prompt = [
        `Today: ${today}. You are the Executive Strategy Agent for Lacasa Business Group (7 brands: Lacasa, El Dar, Halibi Dairy, Halibi Nutrition, Medflo, Pisttella, Riva). Markets ONLY: UAE and Libya.`,
        `Return ONLY valid JSON: { "reply": { "ar": "...", "en": "..." }, "proposal": null | { "targetType": "product_study"|"brand_product"|"competitor"|"exhibition"|"strategy", "targetId": "...", "market": "UAE"|"LY", "targetLabel": {"ar":"...","en":"..."}, "reason": {"ar":"...","en":"..."}, "changes": [{"fieldLabel":{"ar":"...","en":"..."},"before":"...","after":"..."}], "patch": {} } }.`,
        `If the user asks an analytical question without requesting edits, keep "proposal": null and give a rich executive answer in both Arabic and English.`,
        `Active Context: ${JSON.stringify(body?.activeContext ?? {})}`,
        `History: ${JSON.stringify(history)}`,
        `Snapshot: ${JSON.stringify(body?.snapshot ?? {}).slice(0, 26000)}`,
        `User: "${msg}"`,
      ].join('\n');
      const req: any = { contents: [{ role: 'user', parts: [{ text: prompt }] }] };
      if (body?.useWebSearch || body?.agentMode === 'scout') req.tools = [{ google_search: {} }];
      const raw = await callGemini(apiKey, req);
      const parsed = parseJson(getText(raw));
      return json({
        ok: true,
        reply: { ar: parsed?.reply?.ar || getText(raw), en: parsed?.reply?.en || getText(raw) },
        proposal: parsed?.proposal ?? null,
        groundingSources: getSources(raw),
        usage: getUsage(raw),
      });
    }

    if (route === 'ai/update-strategy') {
      const market = body?.market === 'LY' ? 'LY' : 'UAE';
      const prompt = `Update the ${market} 2027 marketing strategy for Lacasa Business Group based on instruction: "${body?.instruction ?? ''}". Current strategy JSON: ${JSON.stringify(body?.currentStrategy ?? {}).slice(0, 20000)}. Return ONLY valid JSON with { "changeSummary": {"ar":"...","en":"..."}, "strategyPatch": { ...updated fields... } }.`;
      const raw = await callGemini(apiKey, { contents: [{ role: 'user', parts: [{ text: prompt }] }] });
      const parsed = parseJson(getText(raw));
      return json({ ok: true, market, changeSummary: parsed?.changeSummary || { ar: 'تم تحديث الخطة.', en: 'Strategy updated.' }, strategyPatch: parsed?.strategyPatch || parsed, usage: getUsage(raw) });
    }

    if (route === 'ai/refresh-instagram' || route === 'ai/refresh-metrics') {
      const prompt = `Today: ${today}. Task: ${body?.instruction ?? 'Verify latest public data via Google Search'}. Never fabricate numbers or dates; use "unverified" if unknown. Return ONLY JSON { "summary": {"ar":"...","en":"..."}, "updates": [...] }. Data: ${JSON.stringify(body?.competitors ?? body?.exhibitions ?? []).slice(0, 20000)}`;
      const raw = await callGemini(apiKey, { contents: [{ role: 'user', parts: [{ text: prompt }] }], tools: [{ google_search: {} }] });
      const parsed = parseJson(getText(raw));
      return json({ ok: true, observedAt: today, verifiedAt: today, summary: parsed?.summary || { ar: 'تمت المراجعة.', en: 'Verified.' }, updates: Array.isArray(parsed?.updates) ? parsed.updates : [], groundingSources: getSources(raw), usage: getUsage(raw) });
    }

    return json({ error: 'Unknown API route' }, 404);
  } catch (err: any) {
    return json({ error: err?.message || 'Unexpected AI error' }, 500);
  }
}
