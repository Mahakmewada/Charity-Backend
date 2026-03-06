const express = require("express");
const router = express.Router();

const donationController = require("../controllers/donation.controller");

router.post("/online", donationController.createOnlineDonation);

router.post("/pickup-request", donationController.createPickupRequest);

router.post("/pickup-donation", donationController.createDonationForPickup);

router.get("/", donationController.getDonations);
router.get("/summary", donationController.getDonationSummary);
router.get("/pickup-requests", donationController.getPickupRequests);

router.get("/:id", donationController.getDonation);
router.put("/:id", donationController.updateDonation);
router.delete("/:id", donationController.deleteDonation);

router.put("/pickup-request/:id", donationController.updatePickupRequest);
router.delete("/pickup-request/:id", donationController.deletePickupRequest);

module.exports = router;