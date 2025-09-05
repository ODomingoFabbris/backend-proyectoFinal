const { Schema, model, Types } = require('mongoose');

const ProfessionalSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    specialtyId: { type: Types.ObjectId, ref: 'Specialty', required: true },
    userId: { type: Types.ObjectId, ref: 'User', required: true, unique: true },
    bio: { type: String, default: '' },
    location: { type: String, default: '' },
    slots: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = model('Professional', ProfessionalSchema);
