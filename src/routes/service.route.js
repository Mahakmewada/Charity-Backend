const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware").verifyToken;
const { checkRole } = require("../middlewares/role.middleware");

const serviceController = require("../controllers/service.controller");

router.post(
  "/",
  serviceController.createService
);

router.put(
  "/:id",
  serviceController.updateService
);

router.get(
  "/",
  serviceController.getServices
);

router.get(
  "/:id",
  serviceController.getServiceById
);

router.delete(
  "/:id",
  serviceController.deleteService
);

module.exports = router;