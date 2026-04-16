const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");

router.get("/", userController.listUsers);

router.post("/", userController.createUser);

router.get("/:id", userController.getUser);

router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);
router.put("/:id/permissions", userController.updatePermissions);
router.put("/:id/access", userController.updateAccess);
router.put("/:id/notifications", userController.updateNotifications);

router.put("/:id/deactivate", userController.deactivateUser);
router.put("/:id/activate", userController.activateUser);

module.exports = router; 