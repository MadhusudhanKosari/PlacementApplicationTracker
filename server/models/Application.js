
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Assessment",
                "Interview",
                "Offer",
                "Rejected"
            ],
            default: "Applied"
        },

        appliedDate: {
            type: Date,
            default: Date.now
        },

        location: {
            type: String,
            trim: true
        },

        jobUrl: {
            type: String,
            trim: true
        },

        notes: {
            type: String,
            trim: true
        },

        interviewDate: {
            type: Date,
            required: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Application", applicationSchema);
