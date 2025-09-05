const appointmentsService = require('../services/appointmentsService');

const create = async (req, res, next) => {
  try {
    const appt = await appointmentsService.create({
      authUserId: req.user.id,
      professionalId: req.body.professionalId,
      dateTime: req.body.dateTime,
      notes: req.body.notes
    });
    res.status(201).json(appt);
  } catch (err) { next(err); }
};

const list = async (req, res, next) => {
  try {
    const { status, userId, professionalId, page = 1, limit = 10 } = req.query;
    const out = await appointmentsService.list({
      role: req.user.role,
      authUserId: req.user.id,
      status, userId, professionalId, page, limit
    });
    res.json(out);
  } catch (err) { next(err); }
};

const patch = async (req, res, next) => {
  try {
    const updated = await appointmentsService.update({
      id: req.params.id,
      role: req.user.role,
      authUserId: req.user.id,
      dateTime: req.body.dateTime,
      status: req.body.status,
      notes: req.body.notes
    });
    res.json(updated);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    const updated = await appointmentsService.cancel({
      id: req.params.id,
      role: req.user.role,
      authUserId: req.user.id
    });
    res.json(updated);
  } catch (err) { next(err); }
};

module.exports = { create, list, patch, remove };
