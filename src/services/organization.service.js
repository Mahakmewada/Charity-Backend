const Organization = require("../models/organization.model");

exports.getOrganizationInfo = async () => {
  return await Organization.findOne();
};

exports.updateOrganizationInfo = async (data) => {
  let org = await Organization.findOne();

  if (!org) {
    org = new Organization(data);
  } else {
    Object.assign(org, data);
  }

  return await org.save();
};