const specialtiesService = require('../services/specialtiesService');

const list = async (_req, res, next) => {
  try {
    const items = await specialtiesService.list();
    res.json(items);
  } catch (err) { next(err); }
};

module.exports = { list };
