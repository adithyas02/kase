const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String },
    content: { type: String, required: true },
    category: { type: String, required: true },
    tags: { type: [String], default: [] },
    image: { type: String },
    author: { type: String, default: "Admin" },

    status: { type: String, default: "published" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("News", newsSchema);
