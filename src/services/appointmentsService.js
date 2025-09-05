const appointmentRepo = require('../repository/appointmentRepo');
const professionalRepo = require('../repository/professionalRepo');

const ensureFuture = (iso) => {
  const dt = new Date(iso);
  if (isNaN(dt.getTime())) {
    const e = new Error('Fecha inválida'); e.status = 400; e.code = 'INVALID_DATETIME'; throw e;
  }
  if (dt.getTime() <= Date.now()) {
    const e = new Error('La fecha debe ser futura'); e.status = 400; e.code = 'INVALID_DATETIME'; throw e;
  }
  return dt;
};

const create = async ({ authUserId, professionalId, dateTime, notes }) => {
  const prof = await professionalRepo.getById(professionalId);
  if (!prof) { const e = new Error('Profesional no encontrado'); e.status = 404; e.code = 'PROFESSIONAL_NOT_FOUND'; throw e; }

  const dt = ensureFuture(dateTime);

  try {
    const created = await appointmentRepo.create({
      userId: authUserId,
      professionalId,
      dateTime: dt,
      status: 'pending',
      notes: notes || ''
    });
    return created;
  } catch (err) {
    if (err?.code === 11000) { 
      const e = new Error('Ese horario ya está reservado'); e.status = 409; e.code = 'SLOT_TAKEN'; throw e;
    }
    throw err;
  }
};

const list = async ({ role, authUserId, status, userId, professionalId, page, limit }) => {
  let inferredProfessionalId = null;
  if (role === 'professional') {
    const mine = await professionalRepo.getByUserId(authUserId);
    inferredProfessionalId = mine?._id?.toString() || null;
  }

  return appointmentRepo.findWithFilters({
    role, authUserId, status, userId, professionalId, page, limit, inferredProfessionalId
  });
};

const canEdit = ({ role, authUserId, appt }) => {
  if (role === 'admin') return true;
  if (role === 'patient') return appt.userId._id.toString() === authUserId;
  if (role === 'professional') return appt.professionalId.userId?.toString?.() === authUserId;
  return false;
};

const update = async ({ id, role, authUserId, dateTime, status, notes }) => {
  const appt = await appointmentRepo.findById(id);
  if (!appt) { const e = new Error('Turno no encontrado'); e.status = 404; e.code = 'NOT_FOUND'; throw e; }

  if (!canEdit({ role, authUserId, appt })) {
    const e = new Error('No tienes permisos para modificar este turno'); e.status = 403; e.code = 'FORBIDDEN'; throw e;
  }

  const update = {};
  if (dateTime) {
    const dt = ensureFuture(dateTime);
    update.dateTime = dt;
  }
  if (status) update.status = status;
  if (typeof notes === 'string') update.notes = notes;

  try {
    const updated = await appointmentRepo.updateById(id, update);
    return updated;
  } catch (err) {
    if (err?.code === 11000) {
      const e = new Error('Ese horario ya está reservado'); e.status = 409; e.code = 'SLOT_TAKEN'; throw e;
    }
    throw err;
  }
};

const cancel = async ({ id, role, authUserId }) => {
  const appt = await appointmentRepo.findById(id);
  if (!appt) { const e = new Error('Turno no encontrado'); e.status = 404; e.code = 'NOT_FOUND'; throw e; }

  if (!canEdit({ role, authUserId, appt })) {
    const e = new Error('No tienes permisos para cancelar este turno'); e.status = 403; e.code = 'FORBIDDEN'; throw e;
  }

  const updated = await appointmentRepo.updateById(id, { status: 'cancelled' });
  return updated;
};

module.exports = { create, list, update, cancel };
