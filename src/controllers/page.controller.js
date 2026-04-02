const pageService = require("../services/page.service");
const { logAudit } = require("../utils/auditLogger");

exports.createPage = async (req, res) => {
  try {
    const page = await pageService.createPage(req.body);

    await logAudit({
      req,
      action: "PAGE_CREATED",
      module: "CMS",
      description: `Page created: ${page.title}`,
      metadata: {
        pageId: page._id,
        title: page.title,
        slug: page.slug,
        type: page.type,
        status: page.status,
      },
    });

    res.status(201).json({ success: true, data: page });
  } catch (error) {
    await logAudit({
      req,
      action: "PAGE_CREATED",
      module: "CMS",
      description: `Failed to create page`,
      status: "FAILED",
      metadata: {
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.listPages = async (req, res) => {
  try {
    const data = await pageService.listPages(req.query);
    res.json({ success: true, ...data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPage = async (req, res) => {
  try {
    const page = await pageService.getPageById(req.params.id);
    res.json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPageBySlug = async (req, res) => {
  try {
    const page = await pageService.getPageBySlug(req.params.slug);
    res.json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPublicMenu = async (req, res) => {
  try {
    const menu = await pageService.getPublicMenu();
    res.json({ success: true, data: menu });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updatePage = async (req, res) => {
  try {
    const oldPage = await pageService.getPageById(req.params.id);
    const page = await pageService.updatePage(req.params.id, req.body);

    await logAudit({
      req,
      action: "PAGE_UPDATED",
      module: "CMS",
      description: `Page updated: ${page.title}`,
      metadata: {
        pageId: page._id,
        oldValues: {
          title: oldPage?.title,
          slug: oldPage?.slug,
          status: oldPage?.status,
        },
        newValues: {
          title: page?.title,
          slug: page?.slug,
          status: page?.status,
        },
      },
    });

    res.json({ success: true, data: page });
  } catch (error) {
    await logAudit({
      req,
      action: "PAGE_UPDATED",
      module: "CMS",
      description: `Failed to update page ${req.params.id}`,
      status: "FAILED",
      metadata: {
        pageId: req.params.id,
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.publishPage = async (req, res) => {
  try {
    const page = await pageService.publishPage(req.params.id);

    await logAudit({
      req,
      action: "PAGE_PUBLISHED",
      module: "CMS",
      description: `Page published: ${page.title}`,
      metadata: {
        pageId: page._id,
        title: page.title,
      },
    });

    res.json({ success: true, data: page });
  } catch (error) {
    await logAudit({
      req,
      action: "PAGE_PUBLISHED",
      module: "CMS",
      description: `Failed to publish page ${req.params.id}`,
      status: "FAILED",
      metadata: {
        pageId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.unpublishPage = async (req, res) => {
  try {
    const page = await pageService.unpublishPage(req.params.id);

    await logAudit({
      req,
      action: "PAGE_UNPUBLISHED",
      module: "CMS",
      description: `Page unpublished: ${page.title}`,
      metadata: {
        pageId: page._id,
        title: page.title,
      },
    });

    res.json({ success: true, data: page });
  } catch (error) {
    await logAudit({
      req,
      action: "PAGE_UNPUBLISHED",
      module: "CMS",
      description: `Failed to unpublish page ${req.params.id}`,
      status: "FAILED",
      metadata: {
        pageId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.duplicatePage = async (req, res) => {
  try {
    const page = await pageService.duplicatePage(req.params.id);

    await logAudit({
      req,
      action: "PAGE_CREATED",
      module: "CMS",
      description: `Page duplicated: ${page.title}`,
      metadata: {
        pageId: page._id,
        title: page.title,
        slug: page.slug,
      },
    });

    res.status(201).json({ success: true, data: page });
  } catch (error) {
    await logAudit({
      req,
      action: "PAGE_CREATED",
      module: "CMS",
      description: `Failed to duplicate page ${req.params.id}`,
      status: "FAILED",
      metadata: {
        pageId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deletePage = async (req, res) => {
  try {
    const page = await pageService.getPageById(req.params.id);

    await pageService.deletePage(req.params.id);

    await logAudit({
      req,
      action: "PAGE_DELETED",
      module: "CMS",
      description: `Page deleted: ${page?.title}`,
      metadata: {
        pageId: req.params.id,
        title: page?.title,
        slug: page?.slug,
      },
    });

    res.json({ success: true, message: "Page deleted" });
  } catch (error) {
    await logAudit({
      req,
      action: "PAGE_DELETED",
      module: "CMS",
      description: `Failed to delete page ${req.params.id}`,
      status: "FAILED",
      metadata: {
        pageId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};