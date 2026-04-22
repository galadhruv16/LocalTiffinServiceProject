const express = require('express');
const router = express.Router();
const { createComplaint, getComplaints, resolveComplaint } = require('../controllers/complaintController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.post('/', protect, createComplaint);
router.get('/', protect, authorize('admin'), getComplaints);
router.patch('/:id/resolve', protect, authorize('admin'), resolveComplaint);

module.exports = router;
