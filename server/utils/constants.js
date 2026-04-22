const ROLES = {
  CUSTOMER: 'customer',
  PROVIDER: 'provider',
  ADMIN: 'admin'
};

const ORDER_STATUS = {
  ORDERED: 'ordered',
  PREPARING: 'preparing',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

const APPROVAL_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  PAUSED: 'paused',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed'
};

const COMPLAINT_STATUS = {
  OPEN: 'open',
  IN_REVIEW: 'in-review',
  RESOLVED: 'resolved'
};

const MEAL_CATEGORIES = ['breakfast', 'lunch', 'dinner', 'snack'];
const FOOD_TYPES = ['veg', 'non-veg', 'vegan', 'other'];
const PLAN_TYPES = ['daily', 'weekly', 'monthly'];

// Allowed order status transitions
const ORDER_TRANSITIONS = {
  [ORDER_STATUS.ORDERED]: [ORDER_STATUS.PREPARING, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.PREPARING]: [ORDER_STATUS.DELIVERED],
  [ORDER_STATUS.DELIVERED]: [],
  [ORDER_STATUS.CANCELLED]: []
};

module.exports = {
  ROLES,
  ORDER_STATUS,
  APPROVAL_STATUS,
  SUBSCRIPTION_STATUS,
  COMPLAINT_STATUS,
  MEAL_CATEGORIES,
  FOOD_TYPES,
  PLAN_TYPES,
  ORDER_TRANSITIONS
};
