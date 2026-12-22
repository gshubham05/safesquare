"use server";
import { timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { connect, dbEnabled } from "./db";
import { PropertyModel, PostModel, VideoModel, LeadModel } from "./models";
import { COOKIE, createSession, requireAdmin } from "./auth";
import { properties as seedProps, posts as seedPosts, videos as seedVideos } from "./data";
import { platformOf, sectionsToContent, slugify, youtubeId } from "./video";
import { fetchInstagramThumb } from "./thumb";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const lines = (s: string) => s.split(/\r?\n|,/).map((x) => x.trim()).filter(Boolean);
const rand = () => Math.random().toString(36).slice(2, 6);
const refresh = () => revalidatePath("/", "layout");

async function guard() {
  await requireAdmin();
  if (!dbEnabled) redirect("/admin?error=nodb");
  await connect();
}

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/* ---------- auth ---------- */

export async function loginAction(fd: FormData) {
  const email = str(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const E = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const P = process.env.ADMIN_PASSWORD || "";
  await new Promise((r) => setTimeout(r, 600)); // slow down guessing
  if (!E || !P || !same(email, E) || !same(password, P)) redirect("/admin/login?error=1");
  await createSession(email);
  redirect("/admin");
}

export async function logoutAction() {
  cookies().delete(COOKIE);
  redirect("/admin/login");
}

/* ---------- properties ---------- */

export async function saveProperty(fd: FormData) {
  await guard();
  const id = str(fd, "id");
  const title = str(fd, "title");
  const data = {
    title,
    location: str(fd, "location"),
    price: str(fd, "price"),
    area: str(fd, "area"),
    type: str(fd, "type") || "Residential",
    verified: fd.get("verified") === "on",
    featured: fd.get("featured") === "on",
    images: lines(str(fd, "images").replace(/,/g, "\n")).slice(0, 12),
    description: str(fd, "description"),
    documents: lines(str(fd, "documents")),
    mapQuery: str(fd, "mapQuery") || str(fd, "location"),
  };
  if (!data.title || !data.location || !data.price || !data.area) redirect(`/admin/properties/${id || "new"}?error=1`);
  if (id) await PropertyModel.findByIdAndUpdate(id, data, { runValidators: true });
  else await PropertyModel.create({ ...data, slug: `${slugify(title) || "property"}-${rand()}` });
  refresh();
  redirect("/admin/properties");
}

export async function toggleVerified(fd: FormData) {
  await guard();
  const p = await PropertyModel.findById(str(fd, "id"));
  if (p) {
    p.verified = !p.verified;
    await p.save();
  }
  refresh();
  revalidatePath("/admin/properties");
}

export async function deleteProperty(fd: FormData) {
  await guard();
  await PropertyModel.findByIdAndDelete(str(fd, "id"));
  refresh();
  revalidatePath("/admin/properties");
}

/* ---------- blog ---------- */

export async function savePost(fd: FormData) {
  await guard();
  const id = str(fd, "id");
  const title = str(fd, "title");
  const data = {
    title,
    category: str(fd, "category") || "Guides",
    excerpt: str(fd, "excerpt"),
    content: String(fd.get("content") ?? "").trim(),
    published: fd.get("published") === "on",
  };
  if (!data.title || !data.content) redirect(`/admin/blog/${id || "new"}?error=1`);
  if (id) await PostModel.findByIdAndUpdate(id, data);
  else await PostModel.create({ ...data, slug: `${slugify(title) || "post"}-${rand()}` });
  refresh();
  redirect("/admin/blog");
}

export async function deletePost(fd: FormData) {
  await guard();
  await PostModel.findByIdAndDelete(str(fd, "id"));
  refresh();
  revalidatePath("/admin/blog");
}

/* ---------- videos ---------- */

export async function saveVideo(fd: FormData) {
  await guard();
  const url = str(fd, "url");
  const title = str(fd, "title");
  if (!title || !/^https?:\/\//i.test(url)) redirect("/admin/videos?error=1");
  const platform = platformOf(url);
  const thumbnail = lines(str(fd, "images").replace(/,/g, "\n"))[0] || "";
  const v = await VideoModel.create({ title, url, platform, ytId: platform === "youtube" ? youtubeId(url) : "", thumbnail });
  if (platform === "instagram" && !thumbnail) {
    const t = await fetchInstagramThumb(url);
    if (t) {
      v.thumbData = t.data;
      v.thumbType = t.type;
      v.thumbnail = `/api/thumb/${v.id}`;
      await v.save();
    }
  }
  refresh();
  redirect("/admin/videos");
}

export async function refreshThumbnail(fd: FormData) {
  await guard();
  const v = await VideoModel.findById(str(fd, "id"));
  if (v && v.platform === "instagram") {
    const t = await fetchInstagramThumb(v.url);
    if (t) {
      v.thumbData = t.data;
      v.thumbType = t.type;
      v.thumbnail = `/api/thumb/${v.id}`;
      await v.save();
    }
  }
  refresh();
  revalidatePath("/admin/videos");
}

export async function deleteVideo(fd: FormData) {
  await guard();
  await VideoModel.findByIdAndDelete(str(fd, "id"));
  refresh();
  revalidatePath("/admin/videos");
}

/* ---------- leads ---------- */

export async function setLeadStatus(fd: FormData) {
  await guard();
  const status = str(fd, "status");
  if (["new", "contacted", "closed"].includes(status)) await LeadModel.findByIdAndUpdate(str(fd, "id"), { status });
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

export async function deleteLead(fd: FormData) {
  await guard();
  await LeadModel.findByIdAndDelete(str(fd, "id"));
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

/* ---------- sample data ---------- */

export async function importSample() {
  await guard();
  if ((await PropertyModel.countDocuments()) === 0) {
    await PropertyModel.insertMany(
      seedProps.map((p) => ({ ...p, featured: p.slug.includes("sahastradhara") || p.slug.includes("raipur") || p.slug.includes("rajpur") }))
    );
  }
  if ((await PostModel.countDocuments()) === 0) {
    await PostModel.insertMany(seedPosts.map((p) => ({ slug: p.slug, title: p.title, category: p.category, excerpt: p.excerpt, content: sectionsToContent(p.sections) })));
  }
  if ((await VideoModel.countDocuments()) === 0) {
    await VideoModel.insertMany(seedVideos.map((v) => ({ title: v.title, url: v.url, platform: v.platform, ytId: v.ytId })));
  }
  refresh();
  redirect("/admin");
}
