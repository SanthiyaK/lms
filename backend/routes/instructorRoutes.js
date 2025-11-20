const express = require('express');
const router = express.Router();
const { protect, authorize } = require("../middlewares/authMiddleware");
const { createInstructor, getInstructors } = require('../controllers/instructorController');

router.post('/', protect, authorize("admin"), createInstructor);
router.get('/', protect, authorize("admin"), getInstructors);

module.exports = router;
