
const Application = require("../models/Application");
const mongoose = require("mongoose");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const handleServerError = (res, error, message = "Something went wrong") => {
    console.error(error);

    return res.status(500).json({
        success: false,
        message
    });
};
// Create a new application
const createApplication = async (req, res) => {
    try {
        const application = await Application.create(req.body);

        res.status(201).json({
            success: true,
            message: "Application added successfully",
            data: application
        });
    } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid application data"
        });
    }

    return handleServerError(res, error, "Failed to create application");
}
};

// Get all applications

const getApplications = async (req, res) => {
    try {
        const { search, status } = req.query;

        let filter = {};

        // Search by company name or job role
        if (search) {
    const safeSearch = escapeRegex(search.trim());

    filter.$or = [
        { company: { $regex: safeSearch, $options: "i" } },
        { role: { $regex: safeSearch, $options: "i" } }
    ];
}

        // Filter by application status
        if (status) {
            filter.status = status;
        }

        const applications = await Application.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
    return handleServerError(res, error, "Failed to fetch applications");
}
};


// Update an application
const updateApplication = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({
        success: false,
        message: "Invalid application ID"
    });
}
//         if (req.body.interviewDate === null) {
//     req.body.$unset = { interviewDate: 1 };
//     delete req.body.interviewDate;
// }
        const allowedFields = [
    "company",
    "role",
    "status",
    "appliedDate",
    "location",
    "jobUrl",
    "interviewDate",
    "notes"
];

const updateData = {};

allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updateData[field] = req.body[field];
    }
});

if (req.body.interviewDate === null) {
    delete updateData.interviewDate;
    updateData.$unset = { interviewDate: 1 };
}

const application = await Application.findByIdAndUpdate(
    req.params.id,
    updateData,
    { returnDocument: "after", runValidators: true }
);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: application
        });
    } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid application data"
        });
    }

    return handleServerError(res, error, "Failed to update application");
}
};

// Delete an application
const deleteApplication = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({
        success: false,
        message: "Invalid application ID"
    });
}
        const application = await Application.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });
    } catch (error) {
    return handleServerError(res, error, "Failed to delete application");
}
};

const getDashboardStats = async (req, res) => {
    try {
        const [
            total,
            applied,
            assessment,
            interview,
            offer,
            rejected
        ] = await Promise.all([
            Application.countDocuments(),
            Application.countDocuments({ status: "Applied" }),
            Application.countDocuments({ status: "Assessment" }),
            Application.countDocuments({ status: "Interview" }),
            Application.countDocuments({ status: "Offer" }),
            Application.countDocuments({ status: "Rejected" })
        ]);

        res.status(200).json({
            success: true,
            data: {
                total,
                applied,
                assessment,
                interview,
                offer,
                rejected
            }
        });

    } catch (error) {
    return handleServerError(res, error, "Failed to fetch dashboard statistics");
}
};

module.exports = {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication,
    getDashboardStats
};
