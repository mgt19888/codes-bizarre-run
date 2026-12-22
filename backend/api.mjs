// The site's own API, called by worker.mjs before the static asset layer.
// Returns a Response for a handled /api/ request, or null to fall through.
//
// Routes:
//   POST /api/_site/contact  — stores a contact message in D1 (contact_messages)
//   POST /api/_site/events   — stores first-party events in D1 (shipsite_events)
//   GET  /api/_site/health   — D1 reachability
//   anything else under /api — 404 JSON (never the HTML shell)

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

async function readJson(request) {
  const type = (request.headers.get("Content-Type") || "").toLowerCase();
  const text = await request.text();
  if (text.length > 64 * 1024) return { error: "payload_too_large" };
  if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
    const params = new URLSearchParams(text);
    const out = {};
    for (const [key, value] of params.entries()) out[key] = value;
    return { value: out };
  }
  if (!text.trim()) return { value: {} };
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== "object" || Array.isArray(value)) return { error: "invalid_json" };
    return { value };
  } catch {
    return { error: "invalid_json" };
  }
}

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function hex(length) {
  let out = "";
  const bytes = new Uint8Array(Math.ceil(length / 2));
  crypto.getRandomValues(bytes);
  for (const byte of bytes) out += byte.toString(16).padStart(2, "0");
  return out.slice(0, length);
}

const SERVER_ONLY_EVENTS = new Set([
  "purchase",
  "refund",
  "paid_task",
  "checkout_started",
  "checkout_completed",
  "checkout_expired",
  "payment_failed",
]);

async function handleContact(request, env) {
  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!env.DB) return json(503, { error: "storage_unavailable" });
  const parsed = await readJson(request);
  if (parsed.error) return json(400, { error: parsed.error });
  const body = parsed.value;
  const email = clean(body.email, 320).toLowerCase();
  const message = clean(body.message, 4000);
  const name = clean(body.name, 120);
  const page = clean(body.page, 200) || "/contact/";
  if (!EMAIL_RE.test(email)) return json(400, { error: "invalid_email" });
  if (message.length < 2) return json(400, { error: "missing_message" });
  const storedMessage = name ? `${message}\n\n— ${name}` : message;
  const id = `msg_${hex(16)}`;
  const createdAt = new Date().toISOString();
  const payload = { email, message: storedMessage.slice(0, 4000), name };
  try {
    await env.DB.prepare(
      "INSERT INTO shipsite_contact_messages (id, path, payload, created_at) VALUES (?, ?, ?, ?)",
    ).bind(id, page, JSON.stringify(payload), createdAt).run();
  } catch (error) {
    console.warn(`contact-store-failed: ${error?.message ?? error}`);
    return json(500, { error: "store_failed" });
  }
  return json(200, { ok: true, stored: true });
}

const EVENT_NAME_RE = /^[a-z][a-z0-9_.:-]{0,63}$/i;

async function handleEvents(request, env) {
  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!env.DB) return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  const parsed = await readJson(request);
  if (parsed.error) return json(400, { error: parsed.error });
  const body = parsed.value;
  const name = clean(body.name, 64);
  if (!EVENT_NAME_RE.test(name)) return json(400, { error: "invalid_event_name" });
  if (SERVER_ONLY_EVENTS.has(name.toLowerCase())) {
    return json(400, { error: "server_only_event" });
  }
  const path = clean(body.path, 300) || "/";
  const props = body.props && typeof body.props === "object" && !Array.isArray(body.props) ? body.props : {};
  // Aggregate mode: never retain an identifier in props. Session events carry sid.
  const sid = clean(body.sid, 120);
  const isAggregate = !sid;
  const keptProps = { ...props };
  if (isAggregate) {
    delete keptProps.sid;
    delete keptProps.attempt_id;
    delete keptProps.checkout_ref;
  }
  try {
    await env.DB.prepare(
      "INSERT INTO shipsite_events (id, name, path, sid, props, occurred_at) VALUES (?, ?, ?, ?, ?, ?)",
    ).bind(
      `evt_${hex(16)}`,
      name,
      path,
      isAggregate ? null : sid,
      JSON.stringify(keptProps).slice(0, 4000),
      new Date().toISOString(),
    ).run();
  } catch (error) {
    console.warn(`event-store-failed: ${error?.message ?? error}`);
    // Events are best-effort and never block the page.
  }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

async function handleHealth(env) {
  if (!env.DB) return json(200, { ok: true, db: false });
  try {
    await env.DB.prepare("SELECT 1").first();
    return json(200, { ok: true, db: true });
  } catch {
    return json(200, { ok: true, db: false });
  }
}

export async function handleApi(request, env) {
  let url;
  try {
    url = new URL(request.url);
  } catch {
    return null;
  }
  if (!url.pathname.startsWith("/api/")) return null;
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method === "OPTIONS" && path.startsWith("/api/_site/")) {
    return new Response(null, {
      status: 204,
      headers: { Allow: "POST, GET, OPTIONS", "Cache-Control": "no-store" },
    });
  }

  try {
    if (path === "/api/_site/contact" || path === "/api/contact") {
      if (request.method === "POST") return await handleContact(request, env);
      return redirect("/contact/");
    }
    if (path === "/api/_site/events") {
      if (request.method === "POST") return await handleEvents(request, env);
      return redirect("/");
    }
    if (path === "/api/_site/health" && (request.method === "GET" || request.method === "HEAD")) return await handleHealth(env);
  } catch (error) {
    console.warn(`api-error: ${path}: ${error?.message ?? error}`);
    return json(500, { error: "server_error" });
  }
  if (request.method === "GET" || request.method === "HEAD") return redirect("/");
  return json(404, { error: "not_found" });
}

function redirect(location) {
  return new Response(null, {
    status: 302,
    headers: { Location: location, "Cache-Control": "no-store" },
  });
}
