const ProviderProfile = require('../models/ProviderProfile');
const User = require('../models/User');

// GET /api/providers — list approved providers
const getProviders = async (req, res, next) => {
  try {
    const { search, location, category, minRating } = req.query;
    
    const filter = { approvalStatus: 'approved' };
    
    if (search) {
      filter.kitchenName = { $regex: search, $options: 'i' };
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (category) {
      filter.cuisineTags = { $in: [category] };
    }
    if (minRating) {
      filter.averageRating = { $gte: parseFloat(minRating) };
    }

    const providers = await ProviderProfile.find(filter)
      .populate('userId', 'name email')
      .sort({ averageRating: -1 });

    res.json(providers);
  } catch (error) {
    next(error);
  }
};

// GET /api/providers/:providerId
const getProviderById = async (req, res, next) => {
  try {
    const provider = await ProviderProfile.findById(req.params.providerId)
      .populate('userId', 'name email');

    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    res.json(provider);
  } catch (error) {
    next(error);
  }
};

// PUT /api/providers/:providerId — provider updates own profile
const updateProvider = async (req, res, next) => {
  try {
    const provider = await ProviderProfile.findById(req.params.providerId);

    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    // Verify ownership
    if (provider.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this profile' });
    }

    const { kitchenName, location, description, cuisineTags, phone, isAvailable } = req.body;

    if (kitchenName) provider.kitchenName = kitchenName;
    if (location) provider.location = location;
    if (description !== undefined) provider.description = description;
    if (cuisineTags) provider.cuisineTags = cuisineTags;
    if (phone !== undefined) provider.phone = phone;
    if (isAvailable !== undefined) provider.isAvailable = isAvailable;

    await provider.save();
    res.json(provider);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/providers/:providerId/approval — admin only
const updateApproval = async (req, res, next) => {
  try {
    const { approvalStatus } = req.body;

    if (!['approved', 'rejected'].includes(approvalStatus)) {
      return res.status(400).json({ message: 'Invalid approval status' });
    }

    const provider = await ProviderProfile.findByIdAndUpdate(
      req.params.providerId,
      { approvalStatus },
      { new: true }
    ).populate('userId', 'name email');

    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    res.json({ message: `Provider ${approvalStatus}`, provider });
  } catch (error) {
    next(error);
  }
};

// GET /api/providers/pending — admin only
const getPendingProviders = async (req, res, next) => {
  try {
    const providers = await ProviderProfile.find({ approvalStatus: 'pending' })
      .populate('userId', 'name email');
    res.json(providers);
  } catch (error) {
    next(error);
  }
};

module.exports = { getProviders, getProviderById, updateProvider, updateApproval, getPendingProviders };
