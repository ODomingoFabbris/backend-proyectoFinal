const { validationResult } = require('express-validator');

const validate = (rules) => [
  ...rules,
  (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) return next();
    const mapped = errors.array().map(e => ({ field: e.path, msg: e.msg }));
    return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Datos inválidos', details: mapped } });
  }
];

module.exports = { validate };
