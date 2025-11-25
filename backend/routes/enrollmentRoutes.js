const express = require('express');
const router = express.Router();
const { protect, authorize } = require("../middlewares/authMiddleware");
const { 
  createEnrollment, 
  getEnrollments, 
  updateEnrollment, 
  deleteEnrollment,
  getMyEnrollments 
} = require('../controllers/enrollmentController');

// Student routes - enroll in courses and view their own enrollments
router.post('/', protect, authorize("student"), createEnrollment);
router.get('/my-enrollments', protect, authorize("student"), getMyEnrollments);

// Admin routes - view all enrollments
router.get('/', protect, authorize("admin"), getEnrollments);

// Update and delete - both admin and student (with restrictions in controller)
router.patch('/:id', protect, updateEnrollment);
router.delete('/:id', protect, deleteEnrollment);

module.exports = router;