const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    view: { type: Boolean, default: false },
    create: { type: Boolean, default: false },
    edit: { type: Boolean, default: false },
    del: { type: Boolean, default: false },
  },
  { _id: false }
);

const notificationSchema = new mongoose.Schema(
  {
    emailEnabled: { type: Boolean, default: true },
    smsEnabled: { type: Boolean, default: false },

    announcements: { type: Boolean, default: true },
    eventReminders: { type: Boolean, default: true },
    scheduleUpdates: { type: Boolean, default: true },

    volunteer: {
      shiftAssignmentsEmail: { type: Boolean, default: true },
      hoursApprovalEmail: { type: Boolean, default: true },
      trainingAlertsEmail: { type: Boolean, default: true },
      opportunitiesEmail: { type: Boolean, default: true },
    },
  },
  { _id: false }
);

const accessSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["Active", "Invited", "Suspended", "Deactivated"],
      default: "Invited",
      index: true,
    },

    mfaRequired: { type: Boolean, default: false },

    accessStartDate: { type: Date, default: null },
    accessEndDate: { type: Date, default: null },

    expirationBehavior: {
      type: String,
      enum: ["Auto-Deactivate", "Suspend", "None"],
      default: "Auto-Deactivate",
    },

    allowedIpAddresses: { type: [String], default: [] },

    forceSignOut: { type: Boolean, default: false },
    mfaResetRequired: { type: Boolean, default: false },
  },
  { _id: false }
);

const inviteSchema = new mongoose.Schema(
  {
    inviteBy: { type: String, enum: ["Email", "SMS"], default: "Email" },
    invitedAt: { type: Date, default: null },
    inviteStatus: {
      type: String,
      enum: ["Pending", "Accepted", "Expired"],
      default: "Pending",
      index: true,
    },
    scheduledExpiration: { type: Boolean, default: false },
    expirationDate: { type: Date, default: null },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    password: { type: String, required: true },

    role: { type: mongoose.Schema.Types.ObjectId, ref: "Role", required: true },

    userType: {
      type: String,
      enum: ["Volunteer", "Staff", "Admin"],
      default: "Volunteer",
      index: true,
    },

    phone: { type: String, default: "" },

    isActive: { type: Boolean, default: true, index: true },

    lastLogin: { type: Date },

    permissions: { type: [permissionSchema], default: [] },

    access: { type: accessSchema, default: () => ({}) },

    invite: { type: inviteSchema, default: () => ({}) },

    notifications: { type: notificationSchema, default: () => ({}) },

    permissionsAccessNote: { type: String, default: "" },
    
    image: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);