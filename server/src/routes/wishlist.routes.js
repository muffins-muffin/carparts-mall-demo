const express = require('express');
const wishlistController = require('../controllers/wishlistController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

router.get('/', wishlistController.list);
router.post('/items', wishlistController.addItem);
router.delete('/items/:productId', wishlistController.removeItem);

module.exports = router;
