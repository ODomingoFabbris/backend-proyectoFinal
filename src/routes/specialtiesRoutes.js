const router = require('express').Router();
const specialtiesController = require('../controllers/specialtiesController');

router.get('/', specialtiesController.list);

module.exports = router;
