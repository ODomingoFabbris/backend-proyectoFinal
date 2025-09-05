const authService = require('../services/authService');

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const out = await authService.register({ name, email, password, role });
    return res.status(201).json(out);
  } catch (err) { next(err); }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const out = await authService.login({ email, password });
    return res.json(out);
  } catch (err) { next(err); }
};

module.exports = { register, login };
