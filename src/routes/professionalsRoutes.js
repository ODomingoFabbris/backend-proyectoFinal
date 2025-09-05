const router = require('express').Router();
const { requireAuth, authorizeRoles } = require('../middlewares/auth');
const professionalsController = require('../controllers/professionalsController');

router.get('/me', requireAuth, authorizeRoles('professional'), professionalsController.me);
router.get('/', professionalsController.list);
router.get('/:id/availability', professionalsController.availability);
router.get('/:id', professionalsController.detail);

module.exports = router;
