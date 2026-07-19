const express = require('express');
const adminController = require('../controllers/adminController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.get('/orders', adminController.listOrders);
router.put('/orders/:id/status', adminController.updateOrderStatus);

module.exports = router;
