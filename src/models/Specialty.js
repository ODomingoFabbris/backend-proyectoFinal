const { Schema, model } = require('mongoose');

const SpecialtySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    isChildSafe: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = model('Specialty', SpecialtySchema);
