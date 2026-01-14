const express = require("express");
const fetchFn = global.fetch || require("node-fetch");

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = parseInt(process.env.PORT || "3000", 10);
const PY_API_URL = (process.env.PY_API_URL || "http://127.0.0.1:5000").replace(
  /\/$/,
  ""
);

async function pyFetch(path, options = {}) {
  const url = `${PY_API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  const res = await fetchFn(url, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }

  if (!res.ok) {
    const msg =
      (json && (json.error || json.message)) ||
      `Python service error (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.payload = json;
    throw err;
  }

  return json;
}

app.get("/api/health", async (_req, res) => {
  try {
    const py = await pyFetch("/api/health");
    res.json({ ok: true, python: py, pyApiUrl: PY_API_URL });
  } catch (e) {
    res.status(502).json({
      ok: false,
      error: e.message || "Python service unreachable",
      pyApiUrl: PY_API_URL,
    });
  }
});

app.get("/api/popular", async (_req, res) => {
  try {
    const py = await pyFetch("/api/popular");
    res.json(py);
  } catch (e) {
    res.status(e.status || 502).json({ error: e.message, details: e.payload });
  }
});

app.post("/api/recommend", async (req, res) => {
  const title = (req.body && req.body.title) || "";
  const k = req.body && req.body.k;

  try {
    const py = await pyFetch("/api/recommend", {
      method: "POST",
      body: JSON.stringify({ title, k }),
    });
    res.json(py);
  } catch (e) {
    res.status(e.status || 502).json({ error: e.message, details: e.payload });
  }
});

app.listen(PORT, () => {
  console.log(`Express gateway listening on http://127.0.0.1:${PORT}`);
  console.log(`Proxying Python API at ${PY_API_URL}`);
});

