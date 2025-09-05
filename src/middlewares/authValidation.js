const { body } = require('express-validator');

const registerRules = [
  body('name').trim().notEmpty().withMessage('name requerido'),
  body('email').isEmail().withMessage('email inválido'),
  body('password').isLength({ min: 6 }).withMessage('password mínimo 6 caracteres'),
  body('role').optional().isIn(['patient', 'professional', 'admin']).withMessage('role inválido')
];

const loginRules = [
  body('email').isEmail().withMessage('email inválido'),
  body('password').notEmpty().withMessage('password requerido')
];

module.exports = { registerRules, loginRules };
