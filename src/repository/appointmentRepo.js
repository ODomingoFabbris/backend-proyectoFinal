const Appointment = require('../models/Appointment');

const create = (data) => Appointment.create(data);

const findWithFilters = async ({ role, authUserId, status, userId, professionalId, page = 1, limit = 10, inferredProfessionalId }) => {
  const filter = {};
  if (status) filter.status = status;

  if (role === 'patient') {
    filter.userId = authUserId;
  } else if (role === 'professional') {
    filter.professionalId = professionalId || inferredProfessionalId || null;
  } else {
    if (userId) filter.userId = userId;
    if (professionalId) filter.professionalId = professionalId;
  }

  if (role === 'professional' && !filter.professionalId) {
    filter.professionalId = '__none__'; 
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Appointment.find(filter)
      .sort({ dateTime: 1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('userId', 'name email')
      .populate('professionalId', 'name'),
    Appointment.countDocuments(filter)
  ]);

  return {
    data: items,
    meta: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  };
};

const findById = (id) =>
  Appointment.findById(id)
    .populate('userId', 'name email role')
    .populate('professionalId', 'name userId');

const updateById = (id, update) => Appointment.findByIdAndUpdate(id, update, { new: true });
const deleteById = (id) => Appointment.findByIdAndDelete(id);

module.exports = { create, findWithFilters, findById, updateById, deleteById };
