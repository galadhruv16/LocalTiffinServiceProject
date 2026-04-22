const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const ProviderProfile = require('../models/ProviderProfile');
const { ORDER_TRANSITIONS } = require('../utils/constants');

// POST /api/orders — customer places order
const placeOrder = async (req, res, next) => {
  try {
    const { providerId, items, notes } = req.body;

    // Validate provider exists and is approved
    const provider = await ProviderProfile.findById(providerId);
    if (!provider || provider.approvalStatus !== 'approved') {
      return res.status(400).json({ message: 'Provider not available' });
    }

    // Load and validate menu items, compute server-side totals
    const orderItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem || !menuItem.isAvailable) {
        return res.status(400).json({ message: `Menu item ${item.menuItemId} not available` });
      }
      if (menuItem.providerId.toString() !== providerId) {
        return res.status(400).json({ message: `Menu item does not belong to this provider` });
      }

      const lineTotal = menuItem.price * item.quantity;
      orderItems.push({
        menuItemId: menuItem._id,
        itemName: menuItem.itemName,
        unitPrice: menuItem.price,
        quantity: item.quantity,
        lineTotal
      });
      totalPrice += lineTotal;
    }

    const order = await Order.create({
      customerId: req.user._id,
      providerId,
      items: orderItems,
      totalPrice,
      notes: notes || ''
    });

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/my — customer order history
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customerId: req.user._id })
      .populate('providerId', 'kitchenName location')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/provider/my — provider incoming orders
const getProviderOrders = async (req, res, next) => {
  try {
    const provider = await ProviderProfile.findOne({ userId: req.user._id });
    if (!provider) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    const orders = await Order.find({ providerId: provider._id })
      .populate('customerId', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/orders/:orderId/status — provider updates order
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Verify provider ownership
    const provider = await ProviderProfile.findOne({ userId: req.user._id });
    if (!provider || order.providerId.toString() !== provider._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Validate status transition
    const allowedTransitions = ORDER_TRANSITIONS[order.status];
    if (!allowedTransitions || !allowedTransitions.includes(status)) {
      return res.status(400).json({
        message: `Cannot transition from '${order.status}' to '${status}'`
      });
    }

    order.status = status;
    await order.save();

    res.json({ message: 'Order status updated', order });
  } catch (error) {
    next(error);
  }
};

module.exports = { placeOrder, getMyOrders, getProviderOrders, updateOrderStatus };
