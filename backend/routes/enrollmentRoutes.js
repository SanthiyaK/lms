const express = require('express');
const router = express.Router();
const { protect, authorize } = require("../middlewares/authMiddleware");
const { createEnrollment, getEnrollments } = require('../controllers/enrollmentController');

router.post('/', protect, authorize("student"), createEnrollment);
router.get('/', protect, authorize("admin"), getEnrollments);

module.exports = router;
