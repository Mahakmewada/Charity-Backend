const ContactInfo = require("../models/contactInfo.model");

exports.getContactInfo = async () => {
  return await ContactInfo.findOne();
};

exports.upsertContactInfo = async (payload) => {
  let contactInfo = await ContactInfo.findOne();

  if (!contactInfo) {
    contactInfo = new ContactInfo(payload);
  } else {
    Object.assign(contactInfo, payload);
  }

  return await contactInfo.save();
};