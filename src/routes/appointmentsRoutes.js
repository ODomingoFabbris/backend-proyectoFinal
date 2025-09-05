const router = require('express').Router();
const { requireAuth, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { createAppointmentRules, updateAppointmentRules } = require('../middlewares/appointmentsValidation');
const appointmentsController = require('../controllers/appointmentsController');

// Crear turno (solo patient)
router.post('/', requireAuth, authorizeRoles('patient'), validate(createAppointmentRules), appointmentsController.create);

// Listar (según rol)
router.get('/', requireAuth, appointmentsController.list);

// Reprogramar/cambiar status
router.patch('/:id', requireAuth, validate(updateAppointmentRules), appointmentsController.patch);

// Cancelar (status: cancelled)
router.delete('/:id', requireAuth, appointmentsController.remove);

module.exports = router;
