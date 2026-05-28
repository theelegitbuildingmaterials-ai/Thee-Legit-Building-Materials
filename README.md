# Thee Legit Building Materials

A premium, production-ready e-commerce web application for building materials supply and delivery.

## Features

- **Authentication**: Secure registration/login with Firebase Auth
- **Product Catalog**: Browse building stones, sand, ballast, cement, iron sheets, and metals
- **Dynamic Pricing**: Prices adjust based on location, quantity, quality, and distance
- **GPS Location**: Live location capture for accurate delivery pricing
- **Shopping Cart**: Persistent cart with quantity management
- **Checkout**: Multi-step checkout with delivery summary
- **Payments**: M-Pesa STK Push simulation + Bank Transfer options
- **Admin Notifications**: All activity logged for admin review
- **Responsive Design**: Mobile-first, works on all devices

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router DOM
- Firebase (Auth + Firestore + Storage)
- Context API for state management
- Lucide React icons

## Project Structure

```
thee-legit-building-materials/
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, Layout
│   │   ├── shop/            # CartDrawer
│   │   ├── auth/            # Auth components
│   │   └── checkout/        # Checkout components
│   ├── context/             # AuthContext, CartContext
│   ├── data/                # Product data
│   ├── firebase/            # Firebase config & services
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # AuthPage, HomePage, ShopPage, ContactPage
│   ├── services/            # emailService, mpesaService
│   └── utils/               # Utility functions
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── .env.example
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Fill in your Firebase credentials in `.env`:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Get your config credentials and add them to `.env`

### 4. Firestore Collections

Create these collections in Firestore:

- `users` - User profiles
- `orders` - Order records
- `inquiries` - Contact form submissions
- `carts` - User cart backups
- `checkout_attempts` - Checkout activity logs

### 5. Run Development Server

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

## Admin Email Notifications

All customer activities are logged and sent to:
- **Email**: kimathitonny812@gmail.com

Activities tracked:
- Purchases & checkouts
- Cart additions
- Contact form submissions
- Product inquiries
- Delivery information

## Payment Methods

### M-Pesa (Demo)
- Simulated STK Push flow
- Demo PIN entry
- Transaction logging

### Bank Transfer
- KCB account details displayed
- Manual confirmation workflow

## Color Theme

- Primary: Orange shades (#f97316, #ea580c, #c2410c)
- Background: White / Gray-50
- Text: Dark gray (#1a1a1a, #3d3d3d)
- Accents: Brand gradients

## License

MIT License - Thee Legit Building Materials
