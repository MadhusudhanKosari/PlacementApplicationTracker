
const express = require("express");

const router = express.Router();

const {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication,
    getDashboardStats
} = require("../controllers/applicationController");

const {
    createApplicationValidation,
    updateApplicationValidation,
    validateRequest
} = require("../validators/applicationValidator");

router.post(
    "/",
    createApplicationValidation,
    validateRequest,
    createApplication
);

router.get("/", getApplications);
router.get("/stats", getDashboardStats);
router.put(
    "/:id",
    updateApplicationValidation,
    validateRequest,
    updateApplication
);

router.delete("/:id", deleteApplication);

module.exports = router;
