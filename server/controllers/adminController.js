const User = require('../models/User');
const ProviderProfile = require('../models/ProviderProfile');
const Order = require('../models/Order');
const Subscription = require('../models/Subscription');
const Complaint = require('../models/Complaint');

// GET /api/admin/stats
const getStats = async (req, res, next) => {
  try {
    const [totalUsers, totalProviders, pendingProviders, totalOrders, totalSubscriptions, openComplaints] = await Promise.all([
      User.countDocuments(),
      ProviderProfile.countDocuments({ approvalStatus: 'approved' }),
      ProviderProfile.countDocuments({ approvalStatus: 'pending' }),
      Order.countDocuments(),
      Subscription.countDocuments(),
      Complaint.countDocuments({ status: { $ne: 'resolved' } })
    ]);

    res.json({
      totalUsers,
      totalProviders,
      pendingProviders,
      totalOrders,
      totalSubscriptions,
      openComplaints
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/admin/users/:userId/toggle
const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({ message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getUsers, toggleUserStatus };
