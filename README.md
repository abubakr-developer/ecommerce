# Foundry Goods — MERN E-Commerce Demo

A basic e-commerce site built on the MERN stack:

- **Frontend:** React + Tailwind CSS (product listings, product detail, cart, checkout, order confirmation)
- **Backend:** Node.js + Express (REST API)
- **Database:** MongoDB (via Mongoose)

## Features

- Product listings with search, category filter, and price sort
- Product details page
- Shopping cart (persisted in localStorage, quantity controls)
- Checkout with shipping form and order placement
- Order processing: stock validation, stock decrement, order record with status field
- Order confirmation page

## Project structure

```
ecommerce-mern/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # Product, Order (Mongoose schemas)
│   ├── routes/                # /api/products, /api/orders
│   ├── seed/seedProducts.js   # sample data loader
│   └── server.js              # Express app entry point
└── frontend/
    ├── public/index.html
    └── src/
        ├── api/api.js          # axios client
        ├── context/CartContext.js
        ├── components/        # Navbar, Footer, ProductCard
        └── pages/              # ProductList, ProductDetail, Cart, Checkout, OrderSuccess
```

## Prerequisites

- Node.js 18+
- A running MongoDB instance (local `mongod`, or a free Atlas cluster)

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env     # edit MONGO_URI if needed
npm run seed              # loads 8 sample products into the database
npm run dev                # starts the API on http://localhost:5000
```

`.env` variables:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
CLIENT_ORIGIN=http://localhost:3000
```

## 2. Frontend setup

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env      # only needed if your API isn't on localhost:5000
npm start                  # starts React on http://localhost:3000
```

The app will open at `http://localhost:3000` and talk to the API at
`http://localhost:5000/api`.

## API reference

| Method | Endpoint                     | Description                              |
|--------|-------------------------------|-------------------------------------------|
| GET    | /api/products                 | List products (`?category=&search=&sort=`) |
| GET    | /api/products/categories      | Distinct category list                    |
| GET    | /api/products/:id             | Single product                            |
| POST   | /api/products                 | Create a product (admin/demo)             |
| POST   | /api/orders                   | Place an order (validates & decrements stock) |
| GET    | /api/orders/:id               | Fetch an order                            |
| GET    | /api/orders                   | List all orders                           |
| PATCH  | /api/orders/:id/status        | Update order status                       |

## Notes on order processing

When an order is placed, the API:
1. Looks up each cart item's product and confirms enough stock exists.
2. Decrements stock for each item.
3. Calculates subtotal, a flat `$9.99` shipping fee (free over `$100`), and total.
4. Saves the order with a `status` field (`pending → processing → shipped → delivered`).

This is done with sequential validation rather than a MongoDB multi-document
transaction so it works against a standalone `mongod`. If you deploy against
a replica set (e.g. MongoDB Atlas), you can upgrade `routes/orders.js` to wrap
the stock updates in a `mongoose` session/transaction for stronger atomicity
under concurrent orders.

## Extending this demo

This is a functional starting point, not a production checkout system. Before
going live you'd want to add: user authentication, real payment processing
(Stripe/PayPal), server-side input validation/sanitization, pagination on the
product list, and an admin interface for managing products and order status.
