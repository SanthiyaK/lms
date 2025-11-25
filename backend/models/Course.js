const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'Instructor' },
  duration: Number
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
