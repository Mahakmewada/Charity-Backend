const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    vacancy: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    salary: { type: String, default: "", trim: true },     
    shift: { type: String, default: "", trim: true },       

    status: {
      type: String,
      enum: ["Pending", "Complete"],
      default: "Pending",
      index: true,
    },

    isActive: { type: Boolean, default: true, index: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Career || mongoose.model("Career", careerSchema);