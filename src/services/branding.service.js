const Branding = require("../models/branding.model");

exports.getBranding = async () => {
  return await Branding.findOne();
};

exports.upsertBranding = async (payload) => {
  let branding = await Branding.findOne();

  if (!branding) {
    branding = new Branding(payload);
  } else {
    Object.assign(branding, payload);
  }

  return await branding.save();
};