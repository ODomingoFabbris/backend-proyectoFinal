const { body } = require('express-validator');

const updateMeRules = [
  body('name').optional().trim().notEmpty().withMessage('name inválido'),
  body('email').optional().isEmail().withMessage('email inválido'),
  body('password').optional().isLength({ min: 6 }).withMessage('password mínimo 6 caracteres')
];

module.exports = { updateMeRules };
