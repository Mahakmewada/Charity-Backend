const Donation = require("../models/donation.model");
const DonationPickupRequest = require("../models/donationPickupRequest.model");

function generateDonationId() {
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `#${random}`;
}

exports.createOnlineDonation = async (payload) => {
  const donation = await Donation.create({
    donorName: payload.donorName,
    donorEmail: payload.donorEmail,
    donorPhone: payload.donorPhone || "",
    donationType: "ONLINE",
    amount: payload.amount,
    recurring: payload.recurring || false,
    coverProcessingFee: payload.coverProcessingFee || false,
    paymentMethod: payload.paymentMethod || "CARD",
    transactionId: payload.transactionId || "",
    donationId: generateDonationId(),
    receiptUrl: payload.receiptUrl || "",
    status: payload.status || "SUCCESS",
  });

  return donation;
};

exports.createPickupRequest = async (payload) => {
  return await DonationPickupRequest.create(payload);
};

exports.createDonationForPickup = async (payload) => {
  const pickup = await DonationPickupRequest.findById(payload.pickupRequestId);

  if (!pickup) {
    throw new Error("Pickup request not found");
  }

  const donation = await Donation.create({
    donorName: payload.donorName,
    donorEmail: payload.donorEmail,
    donorPhone: payload.donorPhone || "",
    donationType: "GOODS",
    amount: payload.amount || 0,
    recurring: false,
    coverProcessingFee: false,
    paymentMethod: payload.paymentMethod || "CARD",
    transactionId: payload.transactionId || "",
    donationId: generateDonationId(),
    receiptUrl: payload.receiptUrl || "",
    status: payload.status || "SUCCESS",
    pickupRequestId: pickup._id,
  });

  await DonationPickupRequest.findByIdAndUpdate(pickup._id, {
    donationLinked: true,
  });

  return donation;
};

exports.getDonations = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.donationType && query.donationType !== "All") {
    filter.donationType = query.donationType;
  }

  if (query.status && query.status !== "All") {
    filter.status = query.status;
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { donorName: { $regex: s, $options: "i" } },
      { donorEmail: { $regex: s, $options: "i" } },
      { donationId: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    Donation.find(filter)
      .populate("pickupRequestId")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Donation.countDocuments(filter),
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

exports.getPickupRequests = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.status && query.status !== "All") {
    filter.status = query.status;
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { fullName: { $regex: s, $options: "i" } },
      { email: { $regex: s, $options: "i" } },
      { pickupAddress: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    DonationPickupRequest.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    DonationPickupRequest.countDocuments(filter),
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

exports.getDonationSummary = async () => {
  const totalDonations = await Donation.countDocuments();
  const onlineDonations = await Donation.countDocuments({ donationType: "ONLINE" });
  const goodsDonations = await Donation.countDocuments({ donationType: "GOODS" });
  const pendingPickupRequests = await DonationPickupRequest.countDocuments({ status: "PENDING" });
  const recurringActiveDonations = await Donation.countDocuments({ recurring: true, status: "SUCCESS" });

  return {
    totalDonations,
    onlineDonations,
    goodsDonations,
    pendingPickupRequests,
    recurringActiveDonations,
  };
};

exports.getDonationById = async (id) => {
  return await Donation.findById(id).populate("pickupRequestId");
};

exports.updateDonation = async (id, payload) => {
  return await Donation.findByIdAndUpdate(id, payload, { new: true }).populate("pickupRequestId");
};

exports.deleteDonation = async (id) => {
  await Donation.findByIdAndDelete(id);
  return true;
};

exports.updatePickupRequest = async (id, payload) => {
  return await DonationPickupRequest.findByIdAndUpdate(id, payload, { new: true });
};

exports.deletePickupRequest = async (id) => {
  await DonationPickupRequest.findByIdAndDelete(id);
  return true;
};