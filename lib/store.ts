import { connect, dbEnabled } from "./db";
import { PropertyModel, PostModel, VideoModel, LeadModel } from "./models";
import { properties as seedProps, posts as seedPosts, videos as seedVideos, type Property, type Post } from "./data";
import { parseContent, youtubeId, platformOf } from "./video";

export type Video = { id: string; title: string; platform: "youtube" | "instagram"; url: string; ytId: string; thumbnail?: string };
export type Lead = {
  id: string; kind: "callback" | "site-visit" | "sell-land"; name: string; phone: string;
  propertyTitle?: string; time?: string; interest?: string; location?: string; area?: string;
  status: "new" | "contacted" | "closed"; createdAt: string;
};
export type AdminProperty = Property & { id: string; featured: boolean };
export type AdminPost = { id: string; slug: string; title: string; category: string; excerpt: string; content: string; published: boolean; updatedAt: string };

const FALLBACK_IMG = "/img/plot-1.svg";

async function useDb() {
  if (!dbEnabled) return false;
  try {
    await connect();
    return true;
  } catch (e) {
    console.error("[db] connection failed", e);
    return false;
  }
}

function lean<T>(d: unknown): T {
  const o = JSON.parse(JSON.stringify(d));
  o.id = o._id;
  delete o._id;
  delete o.__v;
  return o as T;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function toProperty(d: any): Property {
  return {
    slug: d.slug,
    title: d.title,
    location: d.location,
    price: d.price,
    priceValue: 0,
    area: d.area,
    type: d.type,
    verified: !!d.verified,
    images: d.images?.length ? d.images : [FALLBACK_IMG],
    description: d.description || "",
    documents: d.documents || [],
    mapQuery: d.mapQuery || d.location,
  };
}

function toPost(d: any): Post {
  const words = (d.content || "").split(/\s+/).filter(Boolean).length;
  return {
    slug: d.slug,
    title: d.title,
    category: d.category || "Guides",
    excerpt: d.excerpt || "",
    date: new Date(d.updatedAt || d.createdAt || Date.now()).toISOString(),
    readTime: `${Math.max(1, Math.round(words / 200))} min`,
    sections: parseContent(d.content || ""),
  };
}

/* ---------- public ---------- */

export async function getProperties(opts: { type?: string; q?: string; page?: number; pageSize?: number } = {}) {
  const { type = "All", q = "", page = 1, pageSize = 6 } = opts;
  if (!(await useDb())) {
    const ql = q.toLowerCase();
    const all = seedProps.filter((p) => (type === "All" || p.type === type) && (!ql || (p.title + p.location).toLowerCase().includes(ql)));
    return { items: all.slice((page - 1) * pageSize, page * pageSize), total: all.length };
  }
  const filter: Record<string, unknown> = {};
  if (type !== "All") filter.type = type;
  if (q) {
    const r = new RegExp(escapeRe(q), "i");
    filter.$or = [{ title: r }, { location: r }];
  }
  const [docs, total] = await Promise.all([
    PropertyModel.find(filter).sort({ featured: -1, createdAt: -1 }).skip((page - 1) * pageSize).limit(pageSize).lean(),
    PropertyModel.countDocuments(filter),
  ]);
  return { items: docs.map(toProperty), total };
}

export async function getFeatured(n = 3) {
  return (await getProperties({ page: 1, pageSize: n })).items;
}

export async function getProperty(slug: string): Promise<Property | null> {
  if (!(await useDb())) return seedProps.find((p) => p.slug === slug) ?? null;
  const d = await PropertyModel.findOne({ slug }).lean();
  return d ? toProperty(d) : null;
}

export async function getPosts(category?: string): Promise<Post[]> {
  if (!(await useDb())) return seedPosts.filter((p) => !category || category === "All" || p.category === category);
  const filter: Record<string, unknown> = { published: true };
  if (category && category !== "All") filter.category = category;
  return (await PostModel.find(filter).sort({ createdAt: -1 }).limit(50).lean()).map(toPost);
}

export async function getPostCategories(): Promise<string[]> {
  if (!(await useDb())) return Array.from(new Set(seedPosts.map((p) => p.category)));
  return (await PostModel.distinct("category", { published: true })) as string[];
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!(await useDb())) return seedPosts.find((p) => p.slug === slug) ?? null;
  const d = await PostModel.findOne({ slug, published: true }).lean();
  return d ? toPost(d) : null;
}

export async function getVideos(limit = 60): Promise<Video[]> {
  if (!(await useDb())) return seedVideos.slice(0, limit);
  return (await VideoModel.find().select("-thumbData").sort({ createdAt: -1 }).limit(limit).lean()).map((d) => lean<Video>(d));
}

export async function saveLead(data: Record<string, string | undefined>) {
  if (!(await useDb())) {
    console.log("[lead]", data);
    return;
  }
  await LeadModel.create({
    kind: data.kind,
    name: data.name,
    phone: data.phone,
    propertyTitle: data.propertyTitle,
    time: data.time,
    interest: data.interest,
    location: data.location,
    area: data.area,
  });
}

/* ---------- admin ---------- */

export async function adminReady() {
  return useDb();
}

export async function adminProperties(): Promise<AdminProperty[]> {
  if (!(await useDb())) return [];
  return (await PropertyModel.find().sort({ createdAt: -1 }).lean()).map((d) => lean<AdminProperty>(d));
}

export async function adminProperty(id: string): Promise<AdminProperty | null> {
  if (!(await useDb())) return null;
  try {
    const d = await PropertyModel.findById(id).lean();
    return d ? lean<AdminProperty>(d) : null;
  } catch {
    return null;
  }
}

export async function adminPosts(): Promise<AdminPost[]> {
  if (!(await useDb())) return [];
  return (await PostModel.find().sort({ createdAt: -1 }).lean()).map((d) => lean<AdminPost>(d));
}

export async function adminPost(id: string): Promise<AdminPost | null> {
  if (!(await useDb())) return null;
  try {
    const d = await PostModel.findById(id).lean();
    return d ? lean<AdminPost>(d) : null;
  } catch {
    return null;
  }
}

export async function adminLeads(kind?: string, status?: string): Promise<Lead[]> {
  if (!(await useDb())) return [];
  const f: Record<string, string> = {};
  if (kind) f.kind = kind;
  if (status) f.status = status;
  return (await LeadModel.find(f).sort({ createdAt: -1 }).limit(200).lean()).map((d) => lean<Lead>(d));
}

export async function adminStats() {
  if (!(await useDb())) return null;
  const [properties, verified, newLeads, totalLeads, posts, videos, recent] = await Promise.all([
    PropertyModel.countDocuments(),
    PropertyModel.countDocuments({ verified: true }),
    LeadModel.countDocuments({ status: "new" }),
    LeadModel.countDocuments(),
    PostModel.countDocuments(),
    VideoModel.countDocuments(),
    LeadModel.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);
  return { properties, verified, newLeads, totalLeads, posts, videos, recent: recent.map((d) => lean<Lead>(d)) };
}

export { youtubeId, platformOf };
