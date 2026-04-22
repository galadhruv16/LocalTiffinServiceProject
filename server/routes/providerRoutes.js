const express = require('express');
const router = express.Router();
const { getProviders, getProviderById, updateProvider, updateApproval, getPendingProviders } = require('../controllers/providerController');
const { getMenuByProvider } = require('../controllers/menuController');
const { getProviderReviews } = require('../controllers/reviewController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/', getProviders);
router.get('/pending', protect, authorize('admin'), getPendingProviders);
router.get('/:providerId', getProviderById);
router.put('/:providerId', protect, authorize('provider'), updateProvider);
router.patch('/:providerId/approval', protect, authorize('admin'), updateApproval);

// Nested routes
router.get('/:providerId/menu', getMenuByProvider);
router.get('/:providerId/reviews', getProviderReviews);

module.exports = router;
