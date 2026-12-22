export function youtubeId(url: string): string {
  const m =
    url.match(/youtube\.com\/shorts\/([\w-]{6,})/) ||
    url.match(/youtube\.com\/watch\?[^#]*v=([\w-]{6,})/) ||
    url.match(/youtu\.be\/([\w-]{6,})/) ||
    url.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,})/);
  return m ? m[1] : "";
}

export function instagramEmbed(url: string): string {
  const m = url.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/i);
  if (!m) return "";
  return `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed`;
}

export function platformOf(url: string): "youtube" | "instagram" {
  return /instagram\.com/i.test(url) ? "instagram" : "youtube";
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export type Section = { id: string; heading: string; body: string[] };

// Admin writes posts as plain text: lines starting with "## " become headings, blank lines separate paragraphs.
export function parseContent(content: string): Section[] {
  const sections: Section[] = [];
  let cur: Section | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (buf.length) {
      if (!cur) {
        cur = { id: "intro", heading: "Introduction", body: [] };
        sections.push(cur);
      }
      cur.body.push(buf.join(" ").trim());
      buf = [];
    }
  };
  for (const raw of content.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      flush();
      const heading = line.slice(3).trim();
      let id = slugify(heading) || `s${sections.length + 1}`;
      if (sections.some((s) => s.id === id)) id += `-${sections.length + 1}`;
      cur = { id, heading, body: [] };
      sections.push(cur);
    } else if (line === "") flush();
    else buf.push(line);
  }
  flush();
  return sections;
}

export function sectionsToContent(sections: Section[]): string {
  return sections.map((s) => `## ${s.heading}\n\n${s.body.join("\n\n")}`).join("\n\n");
}
