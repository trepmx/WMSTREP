
export async function getJSON<T>(url: string, opts?: RequestInit) {
  const res = await fetch(url, { cache: 'no-store', ...opts })
  if (!res.ok) throw new Error(await res.text())
  return res.json() as Promise<T>
}
