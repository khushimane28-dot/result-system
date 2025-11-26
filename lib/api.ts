export const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8081"

export const fetcher = async (url: string) => {
  const res = await fetch(url, { cache: "no-store" })
  if (!res.ok) {
    throw new Error(await res.text())
  }
  return res.json()
}
