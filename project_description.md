# Project Description

## 1. Project Title
Local Food Sharing and Tiffin Network System

## 2. Product Summary
The Local Food Sharing and Tiffin Network System is a locality-focused web application that connects home-based food providers with residents who want affordable, hygienic, home-cooked meals. The platform supports both one-time food orders and recurring tiffin subscriptions.

The system has three core user roles:
- **Customer**: browses providers, views menus, places orders, subscribes to meal plans, and rates providers.
- **Food Provider**: creates a kitchen profile, manages menu items, handles incoming orders, tracks subscriptions, and views earnings.
- **Admin**: approves providers, manages platform users, monitors activity, and handles complaints.

This product is intentionally scoped for a small residential area or locality. It is not a Swiggy/Zomato-style logistics platform. It focuses on discovery, ordering, subscriptions, and provider-customer coordination.

## 3. Problem Statement
Residents in many local communities want access to affordable homemade food, but there is no structured digital system that connects them with nearby home cooks. Traditional tiffin services are often managed manually using phone calls, WhatsApp messages, notebooks, and ad hoc payment tracking. This causes problems such as:
- poor visibility of available providers and menus,
- difficulty comparing meal options and pricing,
- unstructured order tracking,
- no reliable subscription management,
- weak communication between customers and providers,
- lack of digital records for providers' orders and earnings.

The project solves this by creating a lightweight web-based platform that digitizes provider discovery, menu browsing, one-time ordering, subscription management, reviews, and provider-side order handling.

## 4. Vision
Build a simple, locality-first food platform that helps customers reliably access homemade meals while enabling home cooks to operate like small digital businesses.

## 5. Target Users
### 5.1 Customers
- students
- working professionals
- elderly residents
- bachelors living away from home
- families needing occasional meal support

### 5.2 Food Providers
- home cooks
- tiffin service operators
- small local kitchen businesses
- residents wanting to earn through cooking

### 5.3 Admin / Platform Operator
- manages approvals and trust
- moderates complaints and reviews
- monitors platform health

## 6. Core Goals
- Digitize local tiffin and homemade food ordering.
- Enable customers to discover nearby providers and compare options.
- Help food providers manage menus, incoming orders, subscriptions, and earnings.
- Support simple recurring meal subscriptions.
- Create a scalable base for future features such as payment integration, notifications, and mobile support.

## 7. Scope
### In Scope
- user registration and login
- role-based access (customer, provider, admin)
- provider listing and profile pages
- menu management
- one-time order placement
- meal subscription plans
- basic order status tracking
- ratings and reviews
- provider dashboard
- admin approval and monitoring

### Out of Scope
- real-time delivery fleet tracking
- route optimization
- large multi-city operations
- advanced inventory systems
- complex dynamic pricing
- enterprise accounting

## 8. SDG Mapping
This project aligns primarily with:

### SDG 2: Zero Hunger
Improves access to affordable cooked meals in local communities.

### SDG 8: Decent Work and Economic Growth
Creates income opportunities for home-based food providers and small-scale entrepreneurs.

### SDG 11: Sustainable Cities and Communities
Encourages local community-based service exchange and neighborhood-level food access.

### SDG 12: Responsible Consumption and Production
Can reduce waste through planned subscriptions, localized demand, and made-to-order preparation.

## 9. User Stories
### Customer
- As a customer, I want to register and log in so I can access the platform securely.
- As a customer, I want to browse nearby food providers so I can choose one that fits my needs.
- As a customer, I want to view menus and prices so I can compare options.
- As a customer, I want to place a one-time order so I can buy meals when needed.
- As a customer, I want to subscribe to a daily/weekly/monthly plan so I can automate regular meals.
- As a customer, I want to pause or resume my subscription so I can control recurring orders.
- As a customer, I want to rate and review providers so I can share feedback.

### Provider
- As a provider, I want to create a kitchen profile so customers can discover my service.
- As a provider, I want to add, edit, and remove menu items so I can keep my offerings updated.
- As a provider, I want to manage incoming orders so I can fulfill them properly.
- As a provider, I want to track subscriptions so I can prepare recurring meals accurately.
- As a provider, I want to see earnings summaries so I can monitor my business.

### Admin
- As an admin, I want to approve provider registrations so the platform stays trustworthy.
- As an admin, I want to manage users and providers so I can handle policy violations.
- As an admin, I want to monitor complaints and platform activity so I can maintain service quality.

## 10. Functional Requirements
### 10.1 Authentication
- registration
- login/logout
- role-based redirection
- session persistence

### 10.2 Provider Discovery
- list providers
- view provider details
- show location, cuisine/category, rating, availability

### 10.3 Menu Management
- add menu item
- edit menu item
- delete menu item
- categorize by meal type or food type

### 10.4 Order Management
- cart-like selection or direct order
- place one-time orders
- view order history
- track status: Ordered, Preparing, Delivered

### 10.5 Subscription Management
- daily / weekly / monthly plans
- pause / resume subscription
- track active and inactive subscriptions

### 10.6 Reviews
- submit 1–5 star rating
- add comments
- display average rating per provider

### 10.7 Provider Dashboard
- order summary
- subscription summary
- earnings display
- menu controls

### 10.8 Admin Controls
- approve or reject providers
- manage users
- manage complaints
- monitor basic system stats

## 11. Non-Functional Requirements
- easy to use UI
- responsive frontend
- acceptable performance for locality-scale traffic
- secure authentication practices
- maintainable code structure
- scalable architecture for future backend integration

## 12. Suggested Build Strategy for Vibe Coding
This project should **not** be vibe-coded as one giant prompt. That usually creates broken architecture and duplicate logic. Build it in vertical slices:

### Slice 1: Static frontend shell
- landing page
- login/register page
- provider list page
- provider detail page

### Slice 2: Stateful frontend behavior
- DOM-based filtering
- menu rendering
- cart/order interactions
- subscription form logic

### Slice 3: Backend API
- auth endpoints
- provider CRUD
- menu CRUD
- order endpoints
- subscription endpoints
- review endpoints

### Slice 4: Role dashboards
- customer dashboard
- provider dashboard
- admin dashboard

### Slice 5: Persistence and validation
- database schema
- input validation
- access control
- error handling

## 13. Recommended Initial Tech Stack
### Frontend
- HTML5
- CSS3
- JavaScript (vanilla first)
- optional Bootstrap for rapid UI

### Backend
- Node.js + Express

### Database
- MongoDB for faster prototyping

### Optional Later
- React frontend
- JWT auth
- Razorpay/Stripe
- email/SMS notifications

## 14. Constraints and Risks
- Providers may not update availability consistently.
- Subscription logic becomes messy if data model is weak.
- Role-based access control is easy to get wrong in rushed prototypes.
- Ratings/reviews need moderation or abuse handling.
- If frontend state shape is not defined early, vibe-coded additions will become inconsistent.

## 15. Success Criteria
A successful first version should allow:
- customer registration/login
- provider registration/login
- provider listing and menu browsing
- one-time order placement
- subscription creation and pause/resume
- provider dashboard visibility into orders and earnings
- admin approval flow

## 16. Future Enhancements
- online payments
- notifications via SMS/email/WhatsApp
- chat between customer and provider
- diet-based filters
- mobile app
- analytics dashboard
- coupon/referral system
- map-based provider discovery

## 17. Conclusion
The Local Food Sharing and Tiffin Network System is a pragmatic community-scale digital product. It is best treated as a marketplace-lite platform with subscription capabilities, not as a full delivery-tech platform. If implemented with clear separation between roles, data models, and workflows, it can scale from a class project prototype into a credible production-grade local service application.

