const p1 = process.env.NEXT_PUBLIC_PHONE_PRIMARY || "9837218345";
const p2 = process.env.NEXT_PUBLIC_PHONE_SECONDARY || "7983887661";
const wa = process.env.NEXT_PUBLIC_WHATSAPP || "91" + p1;

export const site = {
  name: "SafeSquare",
  tagline: "Verified Land. Trusted Ownership.",
  city: "Dehradun, Uttarakhand",
  phones: [p1, p2],
  phoneDisplay: (n: string) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`,
  tel: (n: string) => `tel:+91${n}`,
  whatsapp: wa,
  waLink: (text = "Hello SafeSquare, I'd like to know more about verified land in Dehradun.") =>
    `https://wa.me/${wa}?text=${encodeURIComponent(text)}`,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/safesquare",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@safesquare",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://safesquare.in",
};

export const nav = [
  { href: "/properties", label: "Properties" },
  { href: "/sell-your-land", label: "Sell Your Land" },
  { href: "/videos", label: "Videos" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
