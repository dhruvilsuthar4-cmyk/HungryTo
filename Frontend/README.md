# HungryTo – React.js project

HungryTo is a React + Vite frontend for a smart restaurant table-booking and pre-food-ordering system. The existing UI design and customer booking flow have been retained and the Admin, Restaurant and Customer screens have been expanded around the supplied Activity Diagrams and Use Case Diagrams.

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm 9+
- VS Code (recommended)

## Install and run

Open PowerShell in this project folder and run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build:

```powershell
npm run build
npm run preview
```

Run the included validation tests:

```powershell
npm test
```

## Demo logins

The default project runs in local demo mode. Choose the matching role on the login page:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@hungryto.demo` | `HungryToAdmin2026` |
| Restaurant | `restaurant@hungryto.demo` | `HungryToRest2026` |

Customers can create an account from the registration page. Demo credentials are hard-coded only to make local UI evaluation possible. Do not deploy demo mode as a production authentication system.

## Diagram mapping

### Admin module

- Dashboard and booking summary
- Restaurant list, approve, reject, activate, suspend, edit and delete
- Customer list, block/unblock and delete
- Booking status management
- Payment verification and refund workflow
- Restaurant category management
- Booking/revenue/customer reports and browser PDF export
- Feedback/review moderation
- Notifications
- Dining-time, commission, FAQ/chatbot settings area
- Admin profile

### Restaurant module

- Dashboard and booking overview
- View, accept and reject bookings; complete bookings and assign a table
- View pre-orders and accept orders
- Add, edit availability and remove menu items
- Add, disable and remove tables
- View customers linked to bookings
- Notifications
- Restaurant profile, photo selection UI and FAQ/support area

### Customer module

- Registration, login and credential validation
- Forgot-password screen (demo response only)
- Restaurant search and menu browsing
- Table availability selection and booking
- Food pre-order and cart review
- Advance payment verification step (simulated)
- Booking confirmation notification
- Booking history, cancellation and review submission
- Favourites, notifications, profile and chatbot support

## `<<include>>` and `<<extend>>`

The source contains comments marking the required UML processes. The main implemented mandatory (`<<include>>`) flows are:

1. Login → validate credentials.
2. Book table → check available date/time/table and party capacity.
3. Confirm booking → verify the demo advance payment.
4. Booking confirmation → add a confirmation notification.

The optional/conditional (`<<extend>>`) flows include:

1. Login → forgot password.
2. Restaurant approval → suspend/reject/activate when needed.
3. Payment → process a refund after a rejected/cancelled booking.
4. Booking → cancel booking when the customer chooses to.

## Important implementation boundary

This ZIP is the existing **React frontend**. It does not contain a Django/Node backend, database schema, real payment gateway, email/SMS provider, persistent image storage, or a production AI service. The UI demonstrates those flows locally; payments and password reset are not real transactions. Booking, favourites, availability and some dashboard demo data are stored in the browser's local storage. Real authentication, authorization, payment verification, notifications, uploads and permanent records must be enforced by a backend before production deployment.

The restaurant login no longer accepts a restaurant ID alone. The demo uses a role-specific email and password instead.

## API mode (optional)

Copy `.env.example` to `.env` and set `VITE_AUTH_MODE=api` plus `VITE_API_URL` to the backend origin. The current frontend expects the auth routes documented in `src/security/auth.js` (`/api/auth/login/`, `/api/auth/register/`, `/api/auth/logout/`). Confirm that your backend exposes these exact routes and returns a `user` object with `first_name` or `username`, `email` and `role` before enabling API mode.

## Main folders

```text
src/
  components/   Reusable navigation, forms, cards, chatbot and booking UI
  data/         Demo restaurant, menu and table data
  pages/        Customer, booking, restaurant and admin screens
  security/     Input validation, API wrapper and authentication helpers
  utils/        Formatting and shared UI helpers
```
