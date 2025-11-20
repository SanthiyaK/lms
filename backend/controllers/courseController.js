const Course = require('../models/Course');

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const list = await Course.find().populate('instructor');
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
