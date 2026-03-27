const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    amount:{type:String},
    location: { type: String },
    capacity: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Room || mongoose.model("Room", roomSchema);