const express = require('express');
const router = express.Router();
const { placeOrder, getMyOrders, getProviderOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.post('/', protect, authorize('customer'), placeOrder);
router.get('/my', protect, authorize('customer'), getMyOrders);
router.get('/provider/my', protect, authorize('provider'), getProviderOrders);
router.patch('/:orderId/status', protect, authorize('provider'), updateOrderStatus);

module.exports = router;
