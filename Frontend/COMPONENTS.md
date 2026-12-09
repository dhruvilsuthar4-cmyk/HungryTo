# Component guide

## Types

| Type | Meaning | Files |
|---|---|---|
| Root / Provider | Gives shared data and routing to the app | `main.jsx`, `context/AppContext.jsx` |
| Layout | Shown on every page | `components/Layout.jsx`, `Nav.jsx`, `Footer.jsx` |
| Page | One route's full screen | `pages/*.jsx` |
| Container | Holds state, passes it down | `pages/Booking.jsx` |
| Presentational | Shows what it gets through props | `components/booking/*.jsx`, `ReviewBox.jsx`, `RestaurantCard.jsx` |
| Reusable | Used on more than one page | `RestaurantCard.jsx`, `Chatbot.jsx`, `Toast.jsx` |
| Guard | Blocks pages for logged-out users | `components/RequireLogin.jsx` |
| Hook | Reusable logic | `useApp()`, `hooks/useReveal.js` |
| Utility / Data | Plain functions and sample data | `utils/format.js`, `utils/pricing.js`, `data/restaurants.js` |

## Tree

```
main.jsx
└── BrowserRouter
    └── AppProvider
        └── App
            └── Layout
                ├── Nav
                ├── <main>
                │   └── Routes
                │       ├── Home
                │       │   └── RestaurantCard (x3)
                │       ├── Restaurants
                │       │   └── RestaurantCard (xN)
                │       ├── Menu
                │       ├── Auth (mode="login" | "register")
                │       ├── RequireLogin
                │       │   ├── Booking
                │       │   │   ├── StepRestaurant
                │       │   │   ├── StepTables
                │       │   │   ├── StepPreOrder
                │       │   │   └── StepReview
                │       │   ├── Bookings
                │       │   │   └── ReviewBox
                │       │   └── Dashboard
                │       │       ├── RestaurantView
                │       │       └── AdminView
                │       └── Alerts
                ├── Footer
                ├── Chatbot
                └── Toast
```

## Props

| Component | Props | Notes |
|---|---|---|
| `Layout` | `children` | Wraps the page |
| `RestaurantCard` | `restaurant` (object) | One restaurant from `RESTAURANTS` |
| `ReviewBox` | `booking` (object), `onSubmit` (fn) | `onSubmit` gets `{ bid, rid, rating, comment }` |
| `Toast` | `message` (string) | Empty string hides it |
| `Auth` | `mode` ("login" or "register") | Chooses which form to show |
| `RequireLogin` | `children` | Redirects to `/login` if nobody is logged in |
| `StepRestaurant` | `restaurants`, `restaurant`, `restaurantId`, `onPickRestaurant`, `date`, `onDate`, `slot`, `onSlot`, `party`, `onParty`, `onNext`, `canContinue` | Step 1 |
| `StepTables` | `restaurant`, `date`, `slot`, `party`, `selectedTables`, `seatsSelected`, `onToggle`, `onBack`, `onNext`, `canContinue` | Step 2 |
| `StepPreOrder` | `dishes`, `cart`, `dishOff`, `onQty`, `note`, `onNote`, `bill`, `onBack`, `onNext` | Step 3 |
| `StepReview` | `restaurant`, `date`, `slot`, `party`, `selectedTables`, `note`, `bill`, `payment`, `onPayment`, `couponCode`, `onCouponCode`, `onApplyCoupon`, `couponMessage`, `onBack`, `onConfirm` | Step 4 |
| `RestaurantView`, `AdminView` | none | Read shared data with `useApp()` |

## Rule of thumb

- A **page** may use `useApp()` and pass values down.
- A **presentational component** only uses props. This makes it easy to reuse and test.
- Keep calculations (like `priceFor`) in `utils/`, not inside components.
