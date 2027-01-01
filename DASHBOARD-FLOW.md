# HungryTo Dashboard Flow (Frontend Demo)

## Customer
- Browse only restaurants whose status is `Approved`.
- Open a restaurant card to view its gallery and menu.
- Continue to the existing table booking flow.
- View and manage the customer's own bookings and profile in the customer dashboard.

## Restaurant owner
- Register from the Partner with us page.
- Submit owner details, restaurant details, photos, and menu items.
- The application is saved with status `Pending`.
- The owner dashboard displays the application status and does not expose management tabs until approval.
- After approval, the owner can manage their own menu, bookings, tables, profile, notifications, and support content.

## Admin
- Review submitted restaurant applications.
- Approve, reject, suspend, reactivate, edit, or delete a restaurant.
- Only `Approved` restaurants are shown in the public Home and Restaurants listings.
- Existing customer, booking, payment-demo, category, review, report, and settings sections remain in the admin dashboard.

## Important implementation note
This ZIP contains frontend demo behavior. Demo accounts, restaurant applications, menu changes, and dashboard records use browser `localStorage`. Photo files are resized in the browser and stored locally for this demo. This is not secure production storage and does not sync across devices. Connect the backend for real authentication, server-side approval, image storage, booking ownership, and payment verification.

## Run
1. Extract this ZIP.
2. Open a terminal in `Frontend`.
3. Run `npm ci`.
4. Run `npm run dev`.
