const Specialty = require('../models/Specialty');

const list = () => Specialty.find().sort({ name: 1 });

module.exports = { list };
