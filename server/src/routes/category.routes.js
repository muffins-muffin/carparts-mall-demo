const express = require('express');
const categoryController = require('../controllers/categoryController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', categoryController.list);
router.post('/', requireAuth, requireAdmin, categoryController.create);

module.exports = router;
