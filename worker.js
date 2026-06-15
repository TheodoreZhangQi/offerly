const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const MODEL_NAME = "deepseek-chat";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

async function handleChat(request, env) {
  if (request.method !== "POST") return json({ error: { message: "仅支持 POST 请求" } }, 405);

  const apiKey = env.API_KEY?.trim();
  if (!apiKey) return json({ error: { message: "服务端尚未配置 API_KEY Secret" } }, 503);

  const raw = await request.text();
  if (raw.length > 60_000) return json({ error: { message: "请求内容过长" } }, 413);

  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: { message: "请求格式无效" } }, 400); }

  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 4) {
    return json({ error: { message: "消息数量无效" } }, 400);
  }

  const messages = body.messages.map(({ role, content }) => ({ role, content: String(content || "") }));
  const contentLength = messages.reduce((sum, item) => sum + item.content.length, 0);
  if (contentLength > 30_000) return json({ error: { message: "分析内容过长" } }, 413);

  const payload = { model: MODEL_NAME, temperature: 0.3, messages };
  if (body.response_format?.type === "json_object") payload.response_format = { type: "json_object" };
  if (Number.isInteger(body.max_tokens) && body.max_tokens > 0 && body.max_tokens <= 4096) payload.max_tokens = body.max_tokens;

  try {
    const upstream = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(payload),
    });
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") || "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return json({ error: { message: "后端暂时无法连接模型服务" } }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") return handleChat(request, env);
    return env.ASSETS.fetch(request);
  },
};
