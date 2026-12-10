
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
},

role: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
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
    trim: true,
    maxlength: 100
},

        jobUrl: {
    type: String,
    trim: true,
    maxlength: 2048
},

        notes: {
    type: String,
    trim: true,
    maxlength: 1000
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
