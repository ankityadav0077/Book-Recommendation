async function readJson(res) {
  const text = await res.text()
  try {
    return text ? JSON.parse(text) : null
  } catch {
    return { raw: text }
  }
}

export async function apiGet(path) {
  const res = await fetch(path, { method: "GET" })
  const json = await readJson(res)
  if (!res.ok) throw new Error(json?.error || `Request failed (${res.status})`)
  return json
}

export async function apiPost(path, body) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body ?? {}),
  })
  const json = await readJson(res)
  if (!res.ok) throw new Error(json?.error || `Request failed (${res.status})`)
  return json
}

