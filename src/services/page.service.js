const Page = require("../models/page.model");
const slugify = require("../utils/slugify");

async function ensureUniqueSlug(baseSlug, ignoreId = null) {
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const exists = await Page.findOne({
      _id: ignoreId ? { $ne: ignoreId } : { $exists: true },
      slug,
      isDeleted: false,
    });

    if (!exists) return slug;

    counter += 1;
    slug = `${baseSlug}-${counter}`;
  }
}

exports.createPage = async (payload) => {
  const { type, title, headerMenuId } = payload;

  if (!type) throw new Error("type is required");
  if (!title) throw new Error("title is required");

  const doc = { ...payload };

  const baseSlug = slugify(payload.slug || title);
  doc.slug = await ensureUniqueSlug(baseSlug);

  if (type === "SUB_MENU") {
    if (!headerMenuId) {
      throw new Error("headerMenuId is required for SUB_MENU");
    }
  } else {
    doc.headerMenuId = null;
  }

  return await Page.create(doc);
};

exports.listPages = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = { isDeleted: false };

  if (query.type && query.type !== "All") filter.type = query.type;
  if (query.status && query.status !== "All") filter.status = query.status;

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { title: { $regex: s, $options: "i" } },
      { slug: { $regex: s, $options: "i" } },
      { lastUpdateText: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    Page.find(filter)
      .populate("headerMenuId", "title type")
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit),
    Page.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

exports.getPageById = async (id) => {
  return await Page.findOne({ _id: id, isDeleted: false }).populate("headerMenuId", "title type");
};

exports.getPageBySlug = async (slug) => {
  return await Page.findOne({ slug, isDeleted: false, status: "PUBLISHED" });
};
exports.getPublicMenu = async () => {
  const pages = await Page.find({
    isDeleted: false,
    status: "PUBLISHED",
    type: { $in: ["HEADER_MENU", "SUB_MENU"] },
  })
    .select("title slug type headerMenuId sortOrder description")
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();

  const headerMenus = pages.filter((item) => item.type === "HEADER_MENU");
  const subMenus = pages.filter((item) => item.type === "SUB_MENU");

  const menu = headerMenus.map((menuItem) => ({
    ...menuItem,
    children: subMenus
      .filter(
        (sub) => sub.headerMenuId?.toString() === menuItem._id.toString()
      )
      .sort((a, b) => a.sortOrder - b.sortOrder),
  }));

  return menu;
};

exports.updatePage = async (id, payload) => {
  const existing = await Page.findById(id);
  if (!existing || existing.isDeleted) throw new Error("Page not found");

  const next = { ...payload };

  if (existing.type === "GENERAL_PAGE" && (payload.title || payload.slug)) {
    const base = slugify(payload.slug || payload.title || existing.title);
    next.slug = await ensureUniqueSlug(base, id);
  }

  return await Page.findByIdAndUpdate(id, next, { new: true }).populate("headerMenuId", "title type");
};

exports.publishPage = async (id) => {
  return await Page.findByIdAndUpdate(id, { status: "PUBLISHED" }, { new: true });
};

exports.unpublishPage = async (id) => {
  return await Page.findByIdAndUpdate(id, { status: "DRAFT" }, { new: true });
};

exports.duplicatePage = async (id) => {
  const existing = await Page.findById(id);
  if (!existing || existing.isDeleted) throw new Error("Page not found");

  const copy = existing.toObject();
  delete copy._id;
  delete copy.createdAt;
  delete copy.updatedAt;

  copy.title = `${existing.title} Copy`;
  copy.status = "DRAFT";

  if (existing.type === "GENERAL_PAGE") {
    const base = slugify(copy.slug || copy.title);
    copy.slug = await ensureUniqueSlug(base);
  }

  return await Page.create(copy);
};

exports.deletePage = async (id) => {
  await Page.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
  return true;
};