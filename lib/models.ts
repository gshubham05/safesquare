import mongoose, { Schema, models, model } from "mongoose";

const PropertySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    price: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    type: { type: String, enum: ["Residential", "Investment", "Agricultural", "Commercial"], default: "Residential", index: true },
    verified: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    images: { type: [String], default: [] },
    description: { type: String, default: "" },
    documents: { type: [String], default: [] },
    mapQuery: { type: String, default: "" },
  },
  { timestamps: true }
);
PropertySchema.index({ featured: -1, createdAt: -1 });

const PostSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "Guides", trim: true, index: true },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const VideoSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    platform: { type: String, enum: ["youtube", "instagram"], default: "youtube" },
    ytId: { type: String, default: "" },
    thumbnail: { type: String, default: "" },
    thumbData: { type: Buffer },
    thumbType: { type: String, default: "" },
  },
  { timestamps: true }
);

const LeadSchema = new Schema(
  {
    kind: { type: String, enum: ["callback", "site-visit", "sell-land"], required: true, index: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    propertyTitle: String,
    time: String,
    interest: String,
    location: String,
    area: String,
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new", index: true },
  },
  { timestamps: true }
);
LeadSchema.index({ createdAt: -1 });

export const PropertyModel = (models.Property as mongoose.Model<any>) || model("Property", PropertySchema);
export const PostModel = (models.Post as mongoose.Model<any>) || model("Post", PostSchema);
export const VideoModel = (models.Video as mongoose.Model<any>) || model("Video", VideoSchema);
export const LeadModel = (models.Lead as mongoose.Model<any>) || model("Lead", LeadSchema);
