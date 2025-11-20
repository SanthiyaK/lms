const express = require('express');
const router = express.Router();
const { protect, authorize } = require("../middlewares/authMiddleware");
const { createCourse, getCourses } = require('../controllers/courseController');

router.post('/', protect, authorize("admin", "instructor"), createCourse);
router.get('/', protect, getCourses);

module.exports = router;
