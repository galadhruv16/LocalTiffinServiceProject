# File Structure and File Description for AI Coding

## 1. Recommended Tech Stack
For vibe coding, use a stack that is fast to scaffold, easy to reason about, and does not hide too much framework magic.

### Recommended MVP Stack
- **Frontend**: HTML5, CSS3, JavaScript (vanilla), optional Bootstrap
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Authentication**: Express sessions or JWT
- **Testing**: Postman for APIs, manual UI testing first
- **Version Control**: Git

### Why this stack
This stack is better for rapid prototyping than forcing React too early. Vanilla JS keeps DOM behavior explicit. Express keeps routes and controllers simple. MongoDB is faster to adapt while the schema is still evolving.

## 2. Repo Strategy
A bad vibe-coded repo usually fails because of poor boundaries. Keep the repository split into clear layers:
- `client/` for frontend
- `server/` for backend
- shared naming conventions across models, routes, and UI screens

## 3. Suggested Folder Structure
```text
local-food-tiffin-network/
│
├── client/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── providers.html
│   ├── provider-details.html
│   ├── order.html
│   ├── subscriptions.html
│   ├── customer-dashboard.html
│   ├── provider-dashboard.html
│   ├── admin-dashboard.html
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── pages.css
│   │   └── responsive.css
│   │
│   └── js/
│       ├── config.js
│       ├── api.js
│       ├── auth.js
│       ├── utils.js
│       ├── state.js
│       ├── providers.js
│       ├── provider-details.js
│       ├── orders.js
│       ├── subscriptions.js
│       ├── reviews.js
│       ├── customer-dashboard.js
│       ├── provider-dashboard.js
│       └── admin-dashboard.js
│
├── server/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── ProviderProfile.js
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── Subscription.js
│   │   ├── Review.js
│   │   └── Complaint.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── providerRoutes.js
│   │   ├── menuRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── subscriptionRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── adminRoutes.js
│   │   └── complaintRoutes.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── providerController.js
│   │   ├── menuController.js
│   │   ├── orderController.js
│   │   ├── subscriptionController.js
│   │   ├── reviewController.js
│   │   ├── adminController.js
│   │   └── complaintController.js
│   │
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── providerService.js
│   │   ├── orderService.js
│   │   ├── subscriptionService.js
│   │   └── earningsService.js
│   │
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── providerValidator.js
│   │   ├── menuValidator.js
│   │   ├── orderValidator.js
│   │   └── subscriptionValidator.js
│   │
│   └── utils/
│       ├── constants.js
│       ├── helpers.js
│       └── logger.js
│
├── docs/
│   ├── project-description.md
│   ├── file-structure.md
│   └── low-level-design.md
│
├── .env
├── .gitignore
├── package.json
├── README.md
└── postman-collection.json
```

## 4. Frontend File Descriptions

### `client/index.html`
Landing page or home page.
What it does:
- introduces the platform
- shows key features
- provides navigation to login, register, and provider browsing
- may show featured providers or top-rated kitchens

### `client/login.html`
Login UI for all roles.
What it does:
- collects email and password
- submits login request
- stores auth token/session state
- redirects based on role

### `client/register.html`
Registration UI.
What it does:
- allows new user registration
- supports role selection: customer or provider
- if provider is selected, shows additional profile fields

### `client/providers.html`
Provider listing page.
What it does:
- fetches all approved providers
- renders provider cards
- supports filters like rating, location, category
- links to provider detail page

### `client/provider-details.html`
Single provider view.
What it does:
- displays kitchen profile
- shows menu items
- supports item selection for ordering
- displays provider reviews
- gives option to subscribe

### `client/order.html`
Order placement page.
What it does:
- shows selected items
- captures quantity and delivery notes if needed
- submits one-time order
- shows current order status

### `client/subscriptions.html`
Subscription management page.
What it does:
- creates a daily/weekly/monthly plan
- pauses or resumes subscription
- displays active subscription details

### `client/customer-dashboard.html`
Customer dashboard.
What it does:
- shows order history
- shows active subscriptions
- shows recent reviews submitted
- gives navigation shortcuts

### `client/provider-dashboard.html`
Provider control panel.
What it does:
- shows incoming orders
- shows active subscriptions
- supports menu CRUD
- displays earnings metrics
- lets provider update order status

### `client/admin-dashboard.html`
Admin panel.
What it does:
- shows pending provider approvals
- lists users/providers
- shows complaints and moderation controls

## 5. Frontend CSS File Descriptions

### `client/css/base.css`
Global resets and typography.
Contains:
- root variables
- default font styles
- body defaults
- reusable spacing and color tokens

### `client/css/layout.css`
Page layout rules.
Contains:
- header/footer layout
- grid/flex containers
- dashboard shells
- sidebars and content wrappers

### `client/css/components.css`
Reusable component styles.
Contains:
- buttons
- forms
- cards
- badges
- navbars
- tables
- modal styles

### `client/css/pages.css`
Page-specific styling.
Contains:
- provider cards
- menu sections
- dashboard widgets
- login/register page tweaks

### `client/css/responsive.css`
Responsive overrides.
Contains:
- mobile breakpoints
- tablet layout changes
- dashboard collapse behavior

## 6. Frontend JavaScript File Descriptions

### `client/js/config.js`
Central app configuration.
Contains:
- API base URL
- local storage keys
- feature flags if needed

### `client/js/api.js`
HTTP wrapper.
What it does:
- wraps `fetch`
- sets headers
- attaches auth token
- handles JSON parsing and error normalization

### `client/js/auth.js`
Authentication logic.
What it does:
- login
- logout
- register
- token/session storage
- role-based redirect
- route guards for frontend pages

### `client/js/utils.js`
Shared UI helpers.
What it does:
- DOM selectors
- toast rendering
- loading states
- currency/date formatting
- input sanitization helpers

### `client/js/state.js`
Frontend state holder.
What it does:
- stores current user
- stores current cart/order draft
- stores filters and selections
- prevents scattered global variables

### `client/js/providers.js`
Provider listing behavior.
What it does:
- fetches provider list
- renders cards
- applies search/filter/sort
- navigates to provider details

### `client/js/provider-details.js`
Provider page behavior.
What it does:
- fetches provider profile + menu + reviews
- renders menu items
- adds items to cart/order draft
- starts subscription creation flow

### `client/js/orders.js`
Order behavior.
What it does:
- prepares payload for one-time order
- submits order
- fetches order history/status
- updates DOM for tracking

### `client/js/subscriptions.js`
Subscription behavior.
What it does:
- creates subscription plan
- pauses/resumes plan
- renders active subscriptions

### `client/js/reviews.js`
Review behavior.
What it does:
- submit rating and comment
- render review list
- update average ratings UI after new review

### `client/js/customer-dashboard.js`
Customer dashboard logic.
What it does:
- fetches orders, subscriptions, reviews
- renders summary widgets

### `client/js/provider-dashboard.js`
Provider dashboard logic.
What it does:
- menu CRUD actions
- order status updates
- earnings summary rendering
- subscription monitoring

### `client/js/admin-dashboard.js`
Admin dashboard logic.
What it does:
- provider approval actions
- complaint moderation
- user listing and system metrics

## 7. Backend Core Files

### `server/app.js`
Creates the Express app.
What it does:
- initializes middleware
- mounts all routes
- attaches error handlers
- exports app object

### `server/server.js`
Application entry point.
What it does:
- loads env config
- connects database
- starts server listener

### `server/config/db.js`
Database connection module.
What it does:
- connects MongoDB
- handles connection errors
- exports connection logic

### `server/config/env.js`
Environment variable loader and validation.
What it does:
- validates required env vars
- avoids silent startup with missing config

## 8. Backend Model Descriptions

### `models/User.js`
Represents all users.
Fields:
- name
- email
- passwordHash
- role (`customer`, `provider`, `admin`)
- status

### `models/ProviderProfile.js`
Provider-specific metadata.
Fields:
- userId
- kitchenName
- location
- cuisineTags
- availability
- ratingSummary
- approvalStatus

### `models/MenuItem.js`
Provider menu item.
Fields:
- providerId
- itemName
- description
- price
- category
- type (veg/non-veg/vegan)
- availability

### `models/Order.js`
One-time order entity.
Fields:
- customerId
- providerId
- items
- totalPrice
- status
- notes
- timestamps

### `models/Subscription.js`
Recurring meal plan.
Fields:
- customerId
- providerId
- planType
- meals
- startDate
- paused
- status

### `models/Review.js`
Provider feedback.
Fields:
- userId
- providerId
- rating
- comment

### `models/Complaint.js`
Admin moderation entity.
Fields:
- againstUserId or providerId
- raisedBy
- complaintText
- status

## 9. Routes and Controllers
Each route file should stay thin and delegate to controller/service logic.

### `authRoutes.js` / `authController.js`
Endpoints:
- register
- login
- logout
- get current user

### `providerRoutes.js` / `providerController.js`
Endpoints:
- get all approved providers
- get provider by id
- create provider profile
- update provider profile
- admin approve/reject provider

### `menuRoutes.js` / `menuController.js`
Endpoints:
- create menu item
- update menu item
- delete menu item
- list menu by provider

### `orderRoutes.js` / `orderController.js`
Endpoints:
- place order
- list customer orders
- list provider orders
- update order status

### `subscriptionRoutes.js` / `subscriptionController.js`
Endpoints:
- create subscription
- list customer subscriptions
- pause subscription
- resume subscription
- cancel subscription

### `reviewRoutes.js` / `reviewController.js`
Endpoints:
- add review
- list provider reviews

### `adminRoutes.js` / `adminController.js`
Endpoints:
- provider approvals
- manage users
- dashboard stats

### `complaintRoutes.js` / `complaintController.js`
Endpoints:
- create complaint
- list complaints
- resolve complaint

## 10. Middleware Responsibilities

### `authMiddleware.js`
- verify token/session
- attach current user to request

### `roleMiddleware.js`
- restrict access by role
- block customers from provider/admin routes etc.

### `errorMiddleware.js`
- central error formatting
- avoid duplicated try/catch response patterns

### `validateMiddleware.js`
- request body validation
- prevent malformed payloads

## 11. Services Layer Responsibilities
Use services for business rules, not raw DB plumbing only.

### `authService.js`
- password hashing
- credential verification
- token generation

### `providerService.js`
- provider retrieval rules
- approval-state filtering
- rating summary updates

### `orderService.js`
- order creation logic
- total price computation
- status transitions

### `subscriptionService.js`
- create/pause/resume rules
- duplicate active subscription prevention

### `earningsService.js`
- provider earnings summaries
- aggregate counts and totals

## 12. AI Coding Rules for This Repo
An AI agent working on this project should follow these rules:

1. Never put database logic directly in route files.
2. Never mix provider-only UI with admin-only UI.
3. Keep role checks both in backend middleware and frontend redirects.
4. Treat order status transitions as controlled states, not arbitrary strings.
5. Do not duplicate fetch logic across multiple JS files; use `api.js`.
6. Do not create random inline CSS in HTML once CSS files exist.
7. Keep naming consistent across frontend payloads and backend schemas.
8. Avoid building payment or delivery-tracking code in MVP unless explicitly requested.
9. Prefer small functions with clear responsibilities over giant prompt-generated files.
10. When adding a feature, update UI, API contract, validation, and data model together.

## 13. Recommended Build Order
1. Project scaffolding
2. Shared styles and navigation
3. Auth pages and auth backend
4. Provider listing and provider detail pages
5. Menu CRUD
6. One-time order flow
7. Subscription flow
8. Provider dashboard
9. Admin moderation
10. Reviews and ratings
11. Error handling and cleanup

## 14. Common Failure Modes in Vibe Coding
- inconsistent field names (`providerId` vs `provider_id` vs `kitchenId`)
- putting business logic in frontend only
- weak role isolation
- duplicated order status logic across files
- missing validation for provider approval state
- monolithic JS files with no shared helpers
- using localStorage as fake database for too long

## 15. Final Guidance
This file structure is intentionally opinionated. It is designed to keep AI-generated code from collapsing into a disorganized pile of pages, routes, and copy-pasted functions. The biggest risk in vibe coding is not syntax failure; it is architectural drift. This structure minimizes that.

