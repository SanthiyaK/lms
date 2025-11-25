const Enrollment = require('../models/Enrollment');

exports.createEnrollment = async (req, res) => {
  try {
    const { course } = req.body;
    const student = req.user.id; // Get student ID from authenticated user
    
    // Check if already enrolled
    const existing = await Enrollment.findOne({ student, course });
    if (existing) return res.status(400).json({ message: "Already enrolled in this course" });

    const enrollment = await Enrollment.create({ student, course });
    
    // Populate the data before sending response
    await enrollment.populate('student', 'name email');
    await enrollment.populate('course', 'title description instructor');
    await enrollment.populate('course.instructor', 'name email');
    
    res.status(201).json(enrollment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEnrollments = async (req, res) => {
  try {
    // Only admin can access all enrollments
    const enrollments = await Enrollment.find()
      .populate('student', 'name email')
      .populate('course', 'title description instructor')
      .populate('course.instructor', 'name email');
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyEnrollments = async (req, res) => {
  try {
    // Students can only see their own enrollments
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('course', 'title description instructor duration')
      .populate('course.instructor', 'name email');
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateEnrollment = async (req, res) => {
  try {
    const { id } = req.params;
    const { course } = req.body;
    
    let filter = { _id: id };
    // Students can only update their own enrollments
    if (req.user.role === 'student') {
      filter.student = req.user.id;
    }
    
    const enrollment = await Enrollment.findOneAndUpdate(
      filter,
      { course },
      { new: true }
    )
    .populate('student', 'name email')
    .populate('course', 'title description instructor')
    .populate('course.instructor', 'name email');
    
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found or access denied" });
    }
    
    res.json(enrollment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteEnrollment = async (req, res) => {
  try {
    const { id } = req.params;
    
    let filter = { _id: id };
    // Students can only delete their own enrollments
    if (req.user.role === 'student') {
      filter.student = req.user.id;
    }
    
    const enrollment = await Enrollment.findOneAndDelete(filter);
    
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found or access denied" });
    }
    
    res.json({ message: "Enrollment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};