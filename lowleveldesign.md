# Low Level Design

## 1. Purpose of This Document
This document defines the internal design of the Local Food Sharing and Tiffin Network System so an AI coding agent can implement the application with stable module boundaries, clear API contracts, and predictable workflows.

This is a **low-level design**, not a high-level product note. It focuses on modules, data structures, page behavior, request/response shapes, state transitions, validation points, and implementation constraints.

## 2. System Modules
The application is decomposed into the following modules:

1. Authentication Module
2. User and Role Management Module
3. Provider Discovery Module
4. Menu Management Module
5. Order Management Module
6. Subscription Management Module
7. Review and Rating Module
8. Provider Dashboard Module
9. Admin Moderation Module
10. Shared Utility and Validation Module

## 3. Role Model
There are three roles:
- `customer`
- `provider`
- `admin`

### Role Constraints
- Only `customer` can place orders and write reviews.
- Only `provider` can create and manage menu items tied to their profile.
- Only `admin` can approve/reject provider accounts and resolve complaints.
- Providers cannot access admin routes.
- Customers cannot access provider dashboard routes.

## 4. Data Model Design

### 4.1 User
```js
{
  _id,
  name,
  email,
  passwordHash,
  role,              // customer | provider | admin
  isActive,
  createdAt,
  updatedAt
}
```

### 4.2 ProviderProfile
```js
{
  _id,
  userId,
  kitchenName,
  location,
  description,
  cuisineTags: [],
  phone,
  approvalStatus,    // pending | approved | rejected
  averageRating,
  totalReviews,
  isAvailable,
  createdAt,
  updatedAt
}
```

### 4.3 MenuItem
```js
{
  _id,
  providerId,
  itemName,
  description,
  price,
  category,          // breakfast | lunch | dinner | snack
  type,              // veg | non-veg | vegan | other
  isAvailable,
  createdAt,
  updatedAt
}
```

### 4.4 Order
```js
{
  _id,
  customerId,
  providerId,
  items: [
    {
      menuItemId,
      itemName,
      unitPrice,
      quantity,
      lineTotal
    }
  ],
  totalPrice,
  status,            // ordered | preparing | delivered | cancelled
  orderType,         // one-time
  notes,
  createdAt,
  updatedAt
}
```

### 4.5 Subscription
```js
{
  _id,
  customerId,
  providerId,
  planType,          // daily | weekly | monthly
  selectedMeals: [],
  startDate,
  endDate,
  isPaused,
  status,            // active | paused | cancelled | completed
  createdAt,
  updatedAt
}
```

### 4.6 Review
```js
{
  _id,
  customerId,
  providerId,
  rating,            // 1..5
  comment,
  createdAt,
  updatedAt
}
```

### 4.7 Complaint
```js
{
  _id,
  raisedBy,
  againstEntityType, // provider | user
  againstEntityId,
  message,
  status,            // open | in-review | resolved
  createdAt,
  updatedAt
}
```

## 5. Frontend Page-Level Design

### 5.1 Landing Page
Responsibilities:
- show product overview
- show call-to-action buttons
- optionally show featured providers

DOM sections:
- navbar
- hero section
- feature cards
- top providers section
- footer

### 5.2 Login Page
Responsibilities:
- collect email/password
- call login API
- persist auth token or session info
- redirect by role

Validation:
- required email
- required password
- valid email pattern

### 5.3 Register Page
Responsibilities:
- capture name, email, password, role
- if role is provider, capture provider setup details
- call register API

Validation:
- unique email
- password length minimum
- provider kitchen name required if role is provider

### 5.4 Providers Page
Responsibilities:
- fetch approved providers
- display provider cards
- filter by location/rating/category
- search by kitchen name

DOM events:
- search input `input`
- filter dropdown `change`
- provider card click

### 5.5 Provider Details Page
Responsibilities:
- fetch provider profile
- fetch provider menu
- fetch provider reviews
- allow item selection for order
- allow subscription initiation

DOM events:
- add-to-order button click
- quantity changes
- submit review click
- subscribe button click

### 5.6 Order Page
Responsibilities:
- render selected items
- compute total client-side for UX only
- submit final order payload
- show returned order status

### 5.7 Subscription Page
Responsibilities:
- create plan
- display active plan
- pause/resume/cancel actions

### 5.8 Provider Dashboard
Responsibilities:
- render orders by status
- show menu CRUD UI
- show subscription counts
- render earnings summary

### 5.9 Admin Dashboard
Responsibilities:
- pending provider approvals
- complaints list
- user management actions
- metrics cards

## 6. Backend API Design

## 6.1 Authentication APIs
### `POST /api/auth/register`
Request:
```json
{
  "name": "Meet Shah",
  "email": "meet@example.com",
  "password": "StrongPass123",
  "role": "provider",
  "providerProfile": {
    "kitchenName": "Meet's Kitchen",
    "location": "Chembur",
    "description": "Homemade Gujarati meals"
  }
}
```

Response:
```json
{
  "message": "Registration successful",
  "user": {
    "id": "...",
    "name": "Meet Shah",
    "email": "meet@example.com",
    "role": "provider"
  }
}
```

### `POST /api/auth/login`
Request:
```json
{
  "email": "meet@example.com",
  "password": "StrongPass123"
}
```

Response:
```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "...",
    "name": "Meet Shah",
    "role": "provider"
  }
}
```

### `GET /api/auth/me`
Returns current authenticated user.

## 6.2 Provider APIs
### `GET /api/providers`
Query params:
- `search`
- `location`
- `category`
- `minRating`

Returns approved providers only.

### `GET /api/providers/:providerId`
Returns single provider profile.

### `PUT /api/providers/:providerId`
Provider updates own profile.

### `PATCH /api/providers/:providerId/approval`
Admin-only.
Request:
```json
{
  "approvalStatus": "approved"
}
```

## 6.3 Menu APIs
### `GET /api/providers/:providerId/menu`
Returns menu list for provider.

### `POST /api/menu`
Provider-only.
Request:
```json
{
  "itemName": "Veg Thali",
  "description": "2 sabzi, roti, rice, dal",
  "price": 120,
  "category": "lunch",
  "type": "veg",
  "isAvailable": true
}
```

### `PUT /api/menu/:menuItemId`
Updates menu item.

### `DELETE /api/menu/:menuItemId`
Soft delete or hard delete depending on MVP decision.

## 6.4 Order APIs
### `POST /api/orders`
Customer-only.
Request:
```json
{
  "providerId": "provider123",
  "items": [
    {
      "menuItemId": "item1",
      "quantity": 2
    }
  ],
  "notes": "Less spicy"
}
```

Server behavior:
- load referenced menu items
- validate availability
- compute total using DB prices, not client values
- create order with status `ordered`

Response:
```json
{
  "message": "Order placed successfully",
  "order": {
    "id": "order123",
    "status": "ordered",
    "totalPrice": 240
  }
}
```

### `GET /api/orders/my`
Customer order history.

### `GET /api/orders/provider/my`
Provider incoming orders.

### `PATCH /api/orders/:orderId/status`
Provider updates order state.
Allowed transitions:
- ordered -> preparing
- preparing -> delivered
- ordered -> cancelled

Not allowed:
- delivered -> preparing
- cancelled -> delivered

## 6.5 Subscription APIs
### `POST /api/subscriptions`
Customer-only.
Request:
```json
{
  "providerId": "provider123",
  "planType": "weekly",
  "selectedMeals": ["item1", "item2"],
  "startDate": "2026-04-20"
}
```

Validation:
- provider must be approved
- selected meals must belong to provider
- no duplicate active subscription of same plan if business rule forbids it

### `GET /api/subscriptions/my`
Customer subscriptions.

### `PATCH /api/subscriptions/:id/pause`
Sets `isPaused=true`, `status=paused`.

### `PATCH /api/subscriptions/:id/resume`
Sets `isPaused=false`, `status=active`.

### `PATCH /api/subscriptions/:id/cancel`
Sets `status=cancelled`.

## 6.6 Review APIs
### `POST /api/reviews`
Customer-only.
Request:
```json
{
  "providerId": "provider123",
  "rating": 5,
  "comment": "Good quality and timely delivery"
}
```

Validation:
- rating must be integer 1..5
- optional: customer must have placed at least one order with provider

### `GET /api/providers/:providerId/reviews`
Returns reviews for provider.

## 6.7 Complaint APIs
### `POST /api/complaints`
Create complaint.

### `GET /api/complaints`
Admin-only complaint list.

### `PATCH /api/complaints/:id/resolve`
Admin marks complaint resolved.

## 7. Business Rules

### 7.1 Registration Rules
- Email must be unique.
- Role is immutable after registration in MVP.
- Provider registration creates a pending provider profile.
- Provider cannot appear in public listing until approved.

### 7.2 Ordering Rules
- Customer can order only from approved providers.
- Order total must always be computed server-side.
- Ordered items must exist and be available.
- Order status changes must follow allowed transitions.

### 7.3 Subscription Rules
- Subscription belongs to exactly one customer and one provider.
- Pause/resume updates only valid on active or paused subscriptions.
- Cancelled subscriptions cannot be resumed unless explicitly reactivated by a different endpoint.

### 7.4 Review Rules
- One review per customer per provider in MVP, or latest review overwrites prior one.
- Rating aggregation updates provider profile summary.

### 7.5 Approval Rules
- Unapproved providers cannot publish active menus to customers.
- Admin-only action for approval/rejection.

## 8. Validation Design
Use centralized validators.

### Auth validation
- name required
- email valid
- password min length
- role enum

### Menu validation
- itemName required
- price > 0
- category enum
- type enum

### Order validation
- providerId required
- items array non-empty
- quantity >= 1

### Subscription validation
- planType enum
- startDate valid date
- selectedMeals non-empty if required by flow

### Review validation
- rating integer 1..5
- comment max length

## 9. Frontend State Design
Do not let each page invent its own state shape.

### Global-ish state example
```js
const appState = {
  currentUser: null,
  authToken: null,
  selectedProvider: null,
  currentOrderDraft: {
    providerId: null,
    items: []
  },
  filters: {
    search: "",
    location: "",
    minRating: 0
  }
};
```

### Order draft item shape
```js
{
  menuItemId,
  itemName,
  unitPrice,
  quantity
}
```

## 10. DOM Component Design
Even with vanilla JS, treat UI pieces like components.

### Provider Card Component
Inputs:
- kitchenName
- location
- averageRating
- availability

Actions:
- open provider details

### Menu Item Component
Inputs:
- itemName
- description
- price
- category
- type
- availability

Actions:
- add to order

### Order Summary Component
Inputs:
- selected items
- quantities
- computed total

Actions:
- remove item
- change quantity
- submit order

### Review List Component
Inputs:
- reviewer name
- rating
- comment
- date

## 11. Error Handling Design
The system should use consistent error shapes.

### Backend error response shape
```json
{
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email is invalid"
    }
  ]
}
```

### Frontend error handling rules
- show toast for generic failures
- show inline validation messages for form errors
- disable submit buttons during in-flight requests
- handle 401 by redirecting to login
- handle 403 by showing access denied

## 12. Security Design Notes
This is still an academic project, but sloppy security design is still wrong.

Minimum requirements:
- hash passwords with bcrypt
- never store raw passwords
- validate and sanitize all inputs
- verify ownership on provider resources
- verify role on every protected route
- do not trust client-submitted totals or status values
- restrict admin endpoints

## 13. Sequence Flows

### 13.1 Customer places one-time order
1. Customer logs in.
2. Customer opens provider details page.
3. Frontend fetches provider info and menu.
4. Customer selects items and quantities.
5. Frontend stores draft in state.
6. Customer clicks place order.
7. Frontend sends providerId + item ids + quantities.
8. Backend validates provider and menu items.
9. Backend computes total and creates order.
10. Backend responds with order id and status.
11. Frontend displays confirmation.

### 13.2 Provider updates menu item
1. Provider logs in.
2. Provider opens dashboard.
3. Dashboard fetches menu items.
4. Provider edits item fields.
5. Frontend submits update request.
6. Backend verifies ownership.
7. Backend validates new values.
8. Backend updates DB.
9. Frontend refreshes menu list.

### 13.3 Admin approves provider
1. Admin logs in.
2. Admin opens pending provider list.
3. Admin reviews provider details.
4. Admin approves provider.
5. Backend updates approval status.
6. Provider becomes visible in public listing.

## 14. Module Dependencies
- Auth module is foundational and used by all protected modules.
- Provider discovery depends on approved provider profiles.
- Menu module depends on provider approval and ownership.
- Order module depends on menu data and customer auth.
- Subscription module depends on provider/menu/customer.
- Review module depends on customer auth and provider existence.
- Admin module depends on all moderation-sensitive entities.

## 15. Implementation Notes for AI Agent
- Start with schema and API contracts before generating UI logic.
- Do not build admin, provider, and customer pages with shared fragile conditionals in one giant file.
- Keep each page script focused on one page.
- Avoid storing critical business state only in DOM elements.
- Always update provider average rating after review mutation.
- Use enums/constants for order status, approval status, and subscription status.

## 16. Constants to Centralize
```js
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
```

## 17. Suggested First Sprint
Implement only these pieces first:
- auth register/login
- provider listing
- provider details with menu
- one-time order flow
- provider dashboard with menu CRUD

That is the smallest version that still looks real during demos.

## 18. Conclusion
This low-level design is intentionally strict because vibe-coded systems fail when the model is allowed to improvise architecture. The correct way to use AI here is not to ask for the whole app blindly. Use this design as the invariant contract and generate code slice by slice against it.

