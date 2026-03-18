const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointment.controller");


router.post("/", appointmentController.createAppointment);

router.post("/walkin", appointmentController.createWalkin);

router.post("/book-appointment", appointmentController.createPublicAppointment);

router.get("/", appointmentController.getAppointments);

router.put("/:id", appointmentController.updateAppointment);

router.delete("/:id", appointmentController.deleteAppointment);

router.get("/clients", appointmentController.getClients);


module.exports = router;