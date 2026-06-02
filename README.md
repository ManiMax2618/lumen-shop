# 🛍️ Lumen Shop

A modern and responsive e-commerce web application built using React, Vite, Tailwind CSS, and Context API.

Lumen Shop allows users to browse products, search and filter items, sort products, add items to cart, manage quantities, and enjoy a smooth shopping experience with a clean and modern user interface.

---

## 🚀 Live Demo

Add your deployed link here:

https://your-live-demo-link.com

---

## 📸 Screenshots

### Home Page

![Home Page](./screenshots/home.png)

### Shop Page

![Shop Page](./screenshots/shop.png)

### Cart Page

![Cart Page](./screenshots/cart.png)

---

## ✨ Features

### Product Browsing
- Fetches products from an external API
- Displays products in a responsive grid layout
- Featured products section on homepage

### Search & Filtering
- Real-time product search
- Filter products by category
- Multi-category selection support

### Sorting
- Sort products by:
  - Price (Low to High)
  - Price (High to Low)
  - Product Name

### Shopping Cart
- Add products to cart
- Increase or decrease quantity
- Remove items from cart
- Automatic subtotal calculation
- Persistent cart using Local Storage

### Responsive Design
- Mobile Friendly
- Tablet Friendly
- Desktop Optimized

### Performance Enhancements
- Skeleton loading screens
- Smooth animations using Framer Motion
- Optimized state management with React Context API

---

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- React Router DOM
- Tailwind CSS

### State Management
- Context API
- useReducer

### API Handling
- Axios

### Animations
- Framer Motion

### Icons
- React Icons

---

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── cart/
│   ├── layout/
│   └── product/
│
├── context/
│   ├── CartContext.jsx
│   └── ThemeContext.jsx
│
├── hooks/
│   └── useProducts.js
│
├── pages/
│   ├── HomePage.jsx
│   ├── ShopPage.jsx
│   └── CartPage.jsx
│
├── routes/
│   └── AppRoutes.jsx
│
├── services/
│   └── api.js
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/yourusername/lumen-shop.git
```

### Navigate to Project Folder

```bash
cd lumen-shop
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 🧠 Key Concepts Used

- React Functional Components
- React Hooks
- Custom Hooks
- Context API
- useReducer
- Local Storage
- API Integration
- Conditional Rendering
- Component Reusability
- Responsive Design
- Client-side Routing

---

## 🔄 Data Flow

1. Products are fetched from API.
2. Product data is stored and managed through custom hooks.
3. Users can search, filter, and sort products.
4. Selected products are added to cart using Context API.
5. Cart state is persisted using Local Storage.
6. Cart updates automatically calculate totals and quantities.

---

## 🎯 Future Enhancements

- Product Details Page
- Wishlist Functionality
- User Authentication
- Payment Gateway Integration
- Order Tracking
- Backend Integration
- Dark Mode Improvements

---

## 👨‍💻 Author

**Manikanta Kanuri**

B.Tech Computer Science Engineering

Frontend Developer | React Developer


---

## 📄 License

This project is created for learning and portfolio purposes.