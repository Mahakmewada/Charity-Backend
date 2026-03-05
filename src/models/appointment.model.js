const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String
        },

        phone: {
            type: String,
            required: true
        }

    },
    { timestamps: true }
);


const appointmentSchema = new mongoose.Schema(
    {
        clientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Client",
            required: true
        },

        serviceId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Service",
            required: true
        },

        appointmentDate: {
            type: Date,
            required: true
        },

        appointmentTime: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Scheduled", "Walk-in", "Completed", "Cancelled"],
            default: "Scheduled"
        },

        notes: {
            type: String
        },

        type: {
            type: String,
            enum: ["appointment", "walkin"],
            default: "appointment"
        }

    },
    { timestamps: true }
);




const Client = mongoose.model("Client", clientSchema);
const Appointment = mongoose.model("Appointment", appointmentSchema);


module.exports = {
    Client,
    Appointment
};