const FooterContent = require("../models/footerContent.model");

exports.getFooterContent = async () => {
  return await FooterContent.findOne();
};

exports.upsertFooterContent = async (payload) => {
  let footerContent = await FooterContent.findOne();

  if (!footerContent) {
    footerContent = new FooterContent(payload);
  } else {
    Object.assign(footerContent, payload);
  }

  return await footerContent.save();
};