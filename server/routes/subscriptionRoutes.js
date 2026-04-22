const express = require('express');
const router = express.Router();
const { 
  createSubscription, getMySubscriptions, getProviderSubscriptions,
  pauseSubscription, resumeSubscription, cancelSubscription 
} = require('../controllers/subscriptionController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.post('/', protect, authorize('customer'), createSubscription);
router.get('/my', protect, authorize('customer'), getMySubscriptions);
router.get('/provider/my', protect, authorize('provider'), getProviderSubscriptions);
router.patch('/:id/pause', protect, authorize('customer'), pauseSubscription);
router.patch('/:id/resume', protect, authorize('customer'), resumeSubscription);
router.patch('/:id/cancel', protect, authorize('customer'), cancelSubscription);

module.exports = router;
