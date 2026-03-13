const pageService = require("../services/page.service");

exports.createPage = async (req, res) => {
  try {
    const page = await pageService.createPage(req.body);
    res.status(201).json({ success: true, data: page });
  } catch (error) {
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
    const page = await pageService.updatePage(req.params.id, req.body);
    res.json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.publishPage = async (req, res) => {
  try {
    const page = await pageService.publishPage(req.params.id);
    res.json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.unpublishPage = async (req, res) => {
  try {
    const page = await pageService.unpublishPage(req.params.id);
    res.json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.duplicatePage = async (req, res) => {
  try {
    const page = await pageService.duplicatePage(req.params.id);
    res.status(201).json({ success: true, data: page });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deletePage = async (req, res) => {
  try {
    await pageService.deletePage(req.params.id);
    res.json({ success: true, message: "Page deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};