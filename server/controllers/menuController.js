const MenuItem = require('../models/MenuItem');
const ProviderProfile = require('../models/ProviderProfile');

// GET /api/providers/:providerId/menu
const getMenuByProvider = async (req, res, next) => {
  try {
    const items = await MenuItem.find({ providerId: req.params.providerId });
    res.json(items);
  } catch (error) {
    next(error);
  }
};

// POST /api/menu — provider only
const createMenuItem = async (req, res, next) => {
  try {
    const provider = await ProviderProfile.findOne({ userId: req.user._id });
    if (!provider) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    const item = await MenuItem.create({
      providerId: provider._id,
      ...req.body
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// PUT /api/menu/:menuItemId
const updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.menuItemId);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Verify ownership
    const provider = await ProviderProfile.findOne({ userId: req.user._id });
    if (!provider || item.providerId.toString() !== provider._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(item, req.body);
    await item.save();
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/menu/:menuItemId
const deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.menuItemId);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Verify ownership
    const provider = await ProviderProfile.findOne({ userId: req.user._id });
    if (!provider || item.providerId.toString() !== provider._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await item.deleteOne();
    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMenuByProvider, createMenuItem, updateMenuItem, deleteMenuItem };
