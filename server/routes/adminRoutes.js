const express = require('express');
const router = express.Router();
const { getStats, getUsers, toggleUserStatus } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/stats', protect, authorize('admin'), getStats);
router.get('/users', protect, authorize('admin'), getUsers);
router.patch('/users/:userId/toggle', protect, authorize('admin'), toggleUserStatus);

module.exports = router;
