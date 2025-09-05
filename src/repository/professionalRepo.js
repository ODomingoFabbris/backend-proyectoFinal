const Professional = require('../models/Professional');
const Appointment = require('../models/Appointment');

const list = async ({ specialty, page = 1, limit = 10 }) => {
  const filter = {};
  if (specialty) filter.specialtyId = specialty;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Professional.find(filter).populate('specialtyId', 'name isChildSafe').skip(skip).limit(Number(limit)),
    Professional.countDocuments(filter)
  ]);
  return {
    data: items,
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit))
    }
  };
};

const getById = (id) => Professional.findById(id).populate('specialtyId', 'name isChildSafe');
const getByUserId = (userId) => Professional.findOne({ userId }).populate('specialtyId', 'name isChildSafe');

const availability = async (professionalId) => {
  const prof = await Professional.findById(professionalId);
  if (!prof) return null;

  const bookedDocs = await Appointment.find({
    professionalId,
    status: { $ne: 'cancelled' }
  }).select('dateTime');

  const booked = bookedDocs.map(a => a.dateTime.toISOString());
  return {
    professionalId: prof._id.toString(),
    slots: prof.slots, 
    booked
  };
};

module.exports = { list, getById, getByUserId, availability };
