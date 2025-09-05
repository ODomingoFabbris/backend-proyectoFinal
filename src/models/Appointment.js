const { Schema, model, Types } = require('mongoose');

const AppointmentSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    professionalId: { type: Types.ObjectId, ref: 'Professional', required: true },
    dateTime: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    notes: { type: String, default: '' }
  },
  { timestamps: true }
);

AppointmentSchema.index({ professionalId: 1, dateTime: 1 },  { unique: true, partialFilterExpression: { status: { $in: ['pending', 'confirmed'] } } });

module.exports = model('Appointment', AppointmentSchema);
