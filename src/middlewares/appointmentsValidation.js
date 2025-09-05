const { body, param } = require('express-validator');
const { isValidObjectId } = require('mongoose');

const isFutureISO = (value) => {
  const d = new Date(value);
  return !isNaN(d.getTime()) && d.getTime() > Date.now();
};

const createAppointmentRules = [
  body('professionalId').custom(v => isValidObjectId(v)).withMessage('professionalId inválido'),
  body('dateTime').custom(isFutureISO).withMessage('dateTime debe ser ISO futuro'),
  body('notes').optional().isString().isLength({ max: 500 }).withMessage('notes muy largo')
];

const updateAppointmentRules = [
  param('id').custom(v => isValidObjectId(v)).withMessage('id inválido'),
  body('dateTime').optional().custom(isFutureISO).withMessage('dateTime debe ser ISO futuro'),
  body('status').optional().isIn(['pending', 'confirmed', 'cancelled']).withMessage('status inválido'),
  body('notes').optional().isString().isLength({ max: 500 }).withMessage('notes muy largo')
];

module.exports = { createAppointmentRules, updateAppointmentRules };
