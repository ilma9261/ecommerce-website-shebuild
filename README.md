# Velora — Modern E-Commerce Storefront

A responsive, modern e-commerce storefront built with **React.js**, **Vite**, **React Router DOM**, and the **Context API**, consuming live product data from the [Fake Store API](https://fakestoreapi.com). Developed for **College Milestone Project 2**.

---

## Project Overview

Velora demonstrates core frontend engineering concepts in React using functional components and hooks—without relying on heavy UI component libraries or TypeScript. Users can browse live products, search by title, filter by category, sort by price, inspect detailed product information, and manage a persistent shopping cart backed by `localStorage`.

---

## Features

- **Live Product Catalog**: Fetches products and categories dynamically from Fake Store API (`useEffect` + `useState`).
- **Search, Filter & Sort**: Real-time title search, category filtering, price sorting (Low to High / High to Low), and one-click filter clearing. All controls work together seamlessly.
- **Product Details View**: Dedicated dynamic route (`/product/:id`) with large imagery, full description, category, price, star rating, review count, and cart status.
- **Global Shopping Cart (Context API)**:
  - Add items without creating duplicates (increments quantity instead).
  - Increase or decrease item quantities (automatically removes items when quantity drops to 0).
  - Remove individual items or clear the entire cart.
  - Real-time subtotal, total item count, and grand total calculations.
  - Instant live cart badge updates in the Navbar.
- **Cart Persistence**: Automatically saves and restores cart items using browser `localStorage`.
- **Responsive Navigation & Layout**: Clean CSS Grid and Flexbox layouts with a mobile hamburger menu across desktop, laptop, tablet, and mobile screens.
- **Error & Loading States**: Dedicated loading spinner, friendly API error handling with retry support, empty search/cart states, and a custom **404 Not Found** page.
- **SPA Deployment Ready**: Includes `vercel.json` rewrite rules so refreshing dynamic routes never returns a 404 on Vercel.

---

## Technologies Used

- **React 19** (Functional Components & Hooks: `useState`, `useEffect`, `useContext`)
- **Vite 6** (Build tool & dev server)
- **JavaScript (ES6+)**
- **React Router DOM 7** (Client-side routing)
- **Context API** (Global cart state management)
- **CSS3** (Custom properties, Flexbox, CSS Grid)
- **Fetch API** (REST API integration)
- **localStorage** (Client-side cart persistence)

No UI libraries (Bootstrap, Material UI, Chakra UI) or backend databases are used.

---

## API Information

All product data is loaded live from the public **Fake Store API**:

| Purpose | Method | Endpoint |
| --- | --- | --- |
| Get all products | `GET` | `https://fakestoreapi.com/products` |
| Get all categories | `GET` | `https://fakestoreapi.com/products/categories` |
| Get single product details | `GET` | `https://fakestoreapi.com/products/:id` |

---

## Project Folder Structure

```text
ecommerce-storefront/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
├── README.md
└── src/
    ├── components/
    │   ├── Navbar.jsx          # Responsive navbar with live cart count & mobile menu
    │   ├── Footer.jsx          # Store footer with navigation links
    │   ├── ProductCard.jsx     # Reusable product card for catalog grid
    │   ├── Loader.jsx          # Reusable loading spinner
    │   └── SearchBar.jsx       # Search, category filter, and price sort controls
    ├── pages/
    │   ├── Home.jsx            # Hero banner & live product listing page
    │   ├── ProductDetails.jsx  # Dynamic product details page (/product/:id)
    │   ├── Cart.jsx            # Shopping cart page with quantity & summary controls
    │   └── NotFound.jsx        # Custom 404 page
    ├── context/
    │   └── CartContext.jsx     # Global cart state & localStorage persistence
    ├── App.jsx                 # App layout & React Router route definitions
    ├── main.jsx                # React root wrapped with BrowserRouter & CartProvider
    └── index.css               # Complete responsive design system & component styles
```

---

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   cd ecommerce-storefront
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

---

## How to Run Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal (typically `http://localhost:5173`).

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

---

## Screenshots

### Desktop View
> *Placeholder — Add screenshots of Home / Product Listing, Product Details, and Shopping Cart on desktop.*
- `![Desktop Home](./screenshots/desktop-home.png)`
- `![Desktop Product Details](./screenshots/desktop-details.png)`
- `![Desktop Cart](./screenshots/desktop-cart.png)`

### Mobile View
> *Placeholder — Add screenshots of the responsive mobile layout and hamburger navigation menu.*
- `![Mobile Home](./screenshots/mobile-home.png)`
- `![Mobile Cart](./screenshots/mobile-cart.png)`

---

## Deployment & Repository Links

- **Live Deployment (Vercel):** `https://your-project-name.vercel.app` *(placeholder)*
- **GitHub Repository:** `https://github.com/your-username/your-repo-name` *(placeholder)*

---

## AI Usage Disclosure

This project was developed with assistance from an AI coding assistant for structuring the React application, implementing Context API cart logic, designing responsive CSS3 styles, and documenting the codebase. All code has been organized with clear comments and kept concise so it can be reviewed, understood, and explained during practical evaluation and viva.
