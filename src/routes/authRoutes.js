const router = require('express').Router();
const { validate } = require('../middlewares/validate');
const { registerRules, loginRules } = require('../middlewares/authValidation');
const authController = require('../controllers/authController');

router.post('/register', validate(registerRules), authController.register);
router.post('/login', validate(loginRules), authController.login);

module.exports = router;
