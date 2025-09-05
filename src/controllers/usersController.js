const usersService = require('../services/usersService');

const getMe = async (req, res, next) => {
  try {
    const out = await usersService.me(req.user.id);
    res.json(out);
  } catch (err) { next(err); }
};

const patchMe = async (req, res, next) => {
  try {
    const out = await usersService.updateMe(req.user.id, req.body);
    res.json(out);
  } catch (err) { next(err); }
};

module.exports = { getMe, patchMe };
