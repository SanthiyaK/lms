const Enrollment = require('../models/Enrollment');

exports.createEnrollment = async (req, res) => {
  try {
    const { student, course } = req.body;
    const e = await Enrollment.create({ student, course });
    res.status(201).json(e);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEnrollments = async (req, res) => {
  try {
    const list = await Enrollment.find().populate('student').populate('course');
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
