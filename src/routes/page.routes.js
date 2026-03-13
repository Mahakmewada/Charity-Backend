const express = require("express");
const router = express.Router();

const pageController = require("../controllers/page.controller");

router.get("/", pageController.listPages);
router.post("/", pageController.createPage);

router.get("/:id", pageController.getPage);
router.put("/:id", pageController.updatePage);

router.put("/:id/publish", pageController.publishPage);
router.put("/:id/unpublish", pageController.unpublishPage);
router.post("/:id/duplicate", pageController.duplicatePage);

router.delete("/:id", pageController.deletePage);
router.get("/public/menu", pageController.getPublicMenu);
router.get("/public/:slug", pageController.getPageBySlug);

module.exports = router;