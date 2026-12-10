
const { body, validationResult } = require("express-validator");

const validStatuses = [
    "Applied",
    "Assessment",
    "Interview",
    "Offer",
    "Rejected"
];

const createApplicationValidation = [
    body("company")
        .trim()
        .notEmpty()
        .withMessage("Company name is required")
        .isLength({ max: 100 })
        .withMessage("Company name cannot exceed 100 characters"),

    body("role")
        .trim()
        .notEmpty()
        .withMessage("Job role is required")
        .isLength({ max: 100 })
        .withMessage("Job role cannot exceed 100 characters"),

    body("status")
        .optional()
        .isIn(validStatuses)
        .withMessage("Invalid application status"),

    body("appliedDate")
        .optional({ values: "falsy" })
        .isISO8601()
        .withMessage("Enter a valid application date"),

    body("location")
        .optional({ values: "falsy" })
        .trim()
        .isLength({ max: 100 })
        .withMessage("Location cannot exceed 100 characters"),

    body("jobUrl")
        .optional({ values: "falsy" })
        .trim()
        .isURL({ require_protocol: true, protocols: ["http", "https"] })
        .withMessage("Enter a valid HTTP or HTTPS job URL"),

    body("interviewDate")
        .optional({ values: "falsy" })
        .isISO8601()
        .withMessage("Enter a valid interview date"),

    body("notes")
        .optional({ values: "falsy" })
        .trim()
        .isLength({ max: 1000 })
        .withMessage("Notes cannot exceed 1000 characters")
];

const updateApplicationValidation = [
    body("company")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Company name cannot be empty")
        .isLength({ max: 100 })
        .withMessage("Company name cannot exceed 100 characters"),

    body("role")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Job role cannot be empty")
        .isLength({ max: 100 })
        .withMessage("Job role cannot exceed 100 characters"),

    body("status")
        .optional()
        .isIn(validStatuses)
        .withMessage("Invalid application status"),

    body("appliedDate")
        .optional({ values: "falsy" })
        .isISO8601()
        .withMessage("Enter a valid application date"),

    body("location")
        .optional({ values: "falsy" })
        .trim()
        .isLength({ max: 100 })
        .withMessage("Location cannot exceed 100 characters"),

    body("jobUrl")
        .optional({ values: "falsy" })
        .trim()
        .isURL({ require_protocol: true, protocols: ["http", "https"] })
        .withMessage("Enter a valid HTTP or HTTPS job URL"),

    body("interviewDate")
        .optional({ values: "falsy" })
        .isISO8601()
        .withMessage("Enter a valid interview date"),

    body("notes")
        .optional({ values: "falsy" })
        .trim()
        .isLength({ max: 1000 })
        .withMessage("Notes cannot exceed 1000 characters")
];

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(error => error.msg)
        });
    }

    next();
};

module.exports = {
    createApplicationValidation,
    updateApplicationValidation,
    validateRequest
};
