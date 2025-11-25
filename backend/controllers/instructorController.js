const Instructor = require('../models/Instructor');

// Create instructor
exports.createInstructor = async (req, res) => {
  try {
    const inst = await Instructor.create(req.body);
    res.status(201).json(inst);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all instructors
exports.getInstructors = async (req, res) => {
  try {
    const list = await Instructor.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
