const Subscription = require('../models/Subscription');
const ProviderProfile = require('../models/ProviderProfile');
const MenuItem = require('../models/MenuItem');

// POST /api/subscriptions
const createSubscription = async (req, res, next) => {
  try {
    const { providerId, planType, selectedMeals, startDate } = req.body;

    // Validate provider
    const provider = await ProviderProfile.findById(providerId);
    if (!provider || provider.approvalStatus !== 'approved') {
      return res.status(400).json({ message: 'Provider not available' });
    }

    // Validate selected meals belong to provider
    if (selectedMeals && selectedMeals.length > 0) {
      const items = await MenuItem.find({ 
        _id: { $in: selectedMeals }, 
        providerId 
      });
      if (items.length !== selectedMeals.length) {
        return res.status(400).json({ message: 'Some meals do not belong to this provider' });
      }
    }

    // Calculate end date based on plan type
    const start = new Date(startDate);
    let endDate;
    switch (planType) {
      case 'daily': endDate = new Date(start); endDate.setDate(endDate.getDate() + 1); break;
      case 'weekly': endDate = new Date(start); endDate.setDate(endDate.getDate() + 7); break;
      case 'monthly': endDate = new Date(start); endDate.setMonth(endDate.getMonth() + 1); break;
    }

    const subscription = await Subscription.create({
      customerId: req.user._id,
      providerId,
      planType,
      selectedMeals: selectedMeals || [],
      startDate: start,
      endDate
    });

    res.status(201).json({ message: 'Subscription created', subscription });
  } catch (error) {
    next(error);
  }
};

// GET /api/subscriptions/my
const getMySubscriptions = async (req, res, next) => {
  try {
    const subs = await Subscription.find({ customerId: req.user._id })
      .populate('providerId', 'kitchenName location')
      .populate('selectedMeals', 'itemName price')
      .sort({ createdAt: -1 });
    res.json(subs);
  } catch (error) {
    next(error);
  }
};

// GET /api/subscriptions/provider/my
const getProviderSubscriptions = async (req, res, next) => {
  try {
    const provider = await ProviderProfile.findOne({ userId: req.user._id });
    if (!provider) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    const subs = await Subscription.find({ providerId: provider._id })
      .populate('customerId', 'name email')
      .populate('selectedMeals', 'itemName price')
      .sort({ createdAt: -1 });
    res.json(subs);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/subscriptions/:id/pause
const pauseSubscription = async (req, res, next) => {
  try {
    const sub = await Subscription.findById(req.params.id);
    if (!sub) return res.status(404).json({ message: 'Subscription not found' });
    if (sub.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (sub.status !== 'active') {
      return res.status(400).json({ message: 'Can only pause active subscriptions' });
    }

    sub.isPaused = true;
    sub.status = 'paused';
    await sub.save();
    res.json({ message: 'Subscription paused', subscription: sub });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/subscriptions/:id/resume
const resumeSubscription = async (req, res, next) => {
  try {
    const sub = await Subscription.findById(req.params.id);
    if (!sub) return res.status(404).json({ message: 'Subscription not found' });
    if (sub.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (sub.status !== 'paused') {
      return res.status(400).json({ message: 'Can only resume paused subscriptions' });
    }

    sub.isPaused = false;
    sub.status = 'active';
    await sub.save();
    res.json({ message: 'Subscription resumed', subscription: sub });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/subscriptions/:id/cancel
const cancelSubscription = async (req, res, next) => {
  try {
    const sub = await Subscription.findById(req.params.id);
    if (!sub) return res.status(404).json({ message: 'Subscription not found' });
    if (sub.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (['cancelled', 'completed'].includes(sub.status)) {
      return res.status(400).json({ message: 'Subscription already ended' });
    }

    sub.status = 'cancelled';
    await sub.save();
    res.json({ message: 'Subscription cancelled', subscription: sub });
  } catch (error) {
    next(error);
  }
};

module.exports = { 
  createSubscription, getMySubscriptions, getProviderSubscriptions,
  pauseSubscription, resumeSubscription, cancelSubscription 
};
