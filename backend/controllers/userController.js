const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};
