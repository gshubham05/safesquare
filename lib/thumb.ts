// Fetches the cover image Instagram shows for a reel/post (its og:image) so we can store our own copy.
export async function fetchInstagramThumb(url: string): Promise<{ data: Buffer; type: string } | null> {
  const clean = url.split("?")[0].split("#")[0];
  const timed = async (u: string, init: RequestInit = {}) => {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 9000);
    try {
      return await fetch(u, { ...init, signal: c.signal, redirect: "follow", cache: "no-store" });
    } finally {
      clearTimeout(t);
    }
  };
  try {
    const page = await timed(clean, {
      headers: { "user-agent": "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)", "accept-language": "en-US,en;q=0.9" },
    });
    if (!page.ok) return null;
    const html = await page.text();
    const m =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (!m) return null;
    const imgUrl = m[1].replace(/&amp;/g, "&");
    const img = await timed(imgUrl, { headers: { "user-agent": "Mozilla/5.0" } });
    const type = img.headers.get("content-type") || "";
    if (!img.ok || !type.startsWith("image/")) return null;
    const data = Buffer.from(await img.arrayBuffer());
    if (data.length === 0 || data.length > 3 * 1024 * 1024) return null;
    return { data, type };
  } catch {
    return null;
  }
}
