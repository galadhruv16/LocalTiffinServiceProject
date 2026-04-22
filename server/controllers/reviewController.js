const Review = require('../models/Review');
const ProviderProfile = require('../models/ProviderProfile');

// POST /api/reviews
const createReview = async (req, res, next) => {
  try {
    const { providerId, rating, comment } = req.body;

    const provider = await ProviderProfile.findById(providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    // Upsert: one review per customer per provider
    const review = await Review.findOneAndUpdate(
      { customerId: req.user._id, providerId },
      { rating, comment },
      { upsert: true, new: true, runValidators: true }
    );

    // Update provider average rating
    const allReviews = await Review.find({ providerId });
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    
    provider.averageRating = Math.round(avgRating * 10) / 10;
    provider.totalReviews = allReviews.length;
    await provider.save();

    res.status(201).json({ message: 'Review submitted', review });
  } catch (error) {
    next(error);
  }
};

// GET /api/providers/:providerId/reviews
const getProviderReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ providerId: req.params.providerId })
      .populate('customerId', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

module.exports = { createReview, getProviderReviews };
