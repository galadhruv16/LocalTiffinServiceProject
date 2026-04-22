const express = require('express');
const router = express.Router();
const { createMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.post('/', protect, authorize('provider'), createMenuItem);
router.put('/:menuItemId', protect, authorize('provider'), updateMenuItem);
router.delete('/:menuItemId', protect, authorize('provider'), deleteMenuItem);

module.exports = router;
