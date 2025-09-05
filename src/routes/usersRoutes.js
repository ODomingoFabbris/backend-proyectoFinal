const router = require('express').Router();
const { requireAuth } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { updateMeRules } = require('../middlewares/usersValidation');
const usersController = require('../controllers/usersController');

router.get('/me', requireAuth, usersController.getMe);
router.patch('/me', requireAuth, validate(updateMeRules), usersController.patchMe);

module.exports = router;
