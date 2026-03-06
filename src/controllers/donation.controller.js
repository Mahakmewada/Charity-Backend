const donationService = require("../services/donation.service");

exports.createOnlineDonation = async (req, res) => {
  try {
    const item = await donationService.createOnlineDonation(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.createPickupRequest = async (req, res) => {
  try {
    const item = await donationService.createPickupRequest(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.createDonationForPickup = async (req, res) => {
  try {
    const item = await donationService.createDonationForPickup(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDonations = async (req, res) => {
  try {
    const data = await donationService.getDonations(req.query);

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getPickupRequests = async (req, res) => {
  try {
    const data = await donationService.getPickupRequests(req.query);

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDonationSummary = async (req, res) => {
  try {
    const data = await donationService.getDonationSummary();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDonation = async (req, res) => {
  try {
    const item = await donationService.getDonationById(req.params.id);

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateDonation = async (req, res) => {
  try {
    const item = await donationService.updateDonation(req.params.id, req.body);

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteDonation = async (req, res) => {
  try {
    await donationService.deleteDonation(req.params.id);

    res.json({
      success: true,
      message: "Donation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updatePickupRequest = async (req, res) => {
  try {
    const item = await donationService.updatePickupRequest(req.params.id, req.body);

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deletePickupRequest = async (req, res) => {
  try {
    await donationService.deletePickupRequest(req.params.id);

    res.json({
      success: true,
      message: "Pickup request deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};