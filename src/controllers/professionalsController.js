const professionalsService = require('../services/professionalsService');

const list = async (req, res, next) => {
  try {
    const { specialty, page = 1, limit = 10 } = req.query;
    const out = await professionalsService.list({ specialty, page, limit });
    res.json(out);
  } catch (err) { next(err); }
};

const detail = async (req, res, next) => {
  try {
    const item = await professionalsService.get(req.params.id);
    if (!item) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Profesional no encontrado' } });
    res.json(item);
  } catch (err) { next(err); }
};

const me = async (req, res, next) => {
  try {
    const item = await professionalsService.getMine(req.user.id);
    if (!item) return res.status(404).json({ error: { code: 'PROFESSIONAL_NOT_FOUND', message: 'Profesional no encontrado' } });
    res.json(item);
  } catch (err) { next(err); }
};

const availability = async (req, res, next) => {
  try {
    const out = await professionalsService.availability(req.params.id);
    if (!out) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Profesional no encontrado' } });
    res.json(out);
  } catch (err) { next(err); }
};

module.exports = { list, detail, me, availability };
