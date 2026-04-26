🛍️ Shopyra – Modern E-Commerce Web App
=======================================

Shopyra is a full-stack e-commerce web application built with React and modern web technologies. It provides a seamless shopping experience for users and a management system for shop owners.

  

🚀 Features
-----------

 👤 User Features

   User Authentication (Login / Signup)
   Browse Products
   View Product Details
   Add to Cart
   Checkout System
   Order Success Page
   Dark Mode Toggle 🌙
   Responsive UI

 🛒 Cart & Checkout

   Add / Remove Items
   Quantity Management
   Address Selection
   Order Placement

 🛠️ Admin Features

   Add Products
   Edit Products
   Delete Products
   View Product List

  

🧱 Tech Stack
-------------

 Frontend

   React.js
   React Router DOM
   Tailwind CSS (v4)
   Context API (State Management)

 Backend (Planned / Optional)

   Node.js
   Express.js
   MongoDB

  

📁 Project Structure
--------------------

    src/
    │
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   └── ProtectedRoute.jsx
    │
    ├── context/
    │   ├── AuthContext.jsx
    │   ├── CartContext.jsx
    │   └── ThemeContext.jsx
    │
    ├── pages/
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── SignUp.jsx
    │   ├── ProductDetails.jsx
    │   ├── Cart.jsx
    │   ├── Checkout.jsx
    │   ├── CheckoutAddress.jsx
    │   └── OrderSuccess.jsx
    │
    ├── admin/
    │   ├── AddProduct.jsx
    │   ├── EditProduct.jsx
    │   └── ProductList.jsx
    │
    ├── App.jsx
    └── main.jsx
    

  

⚙️ Installation & Setup
-----------------------

 1️⃣ Clone the repository

    git clone https://github.com/your-username/shopyra.git
    cd shopyra
    

 2️⃣ Install dependencies

    npm install
    

 3️⃣ Install Tailwind CSS

    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    

 4️⃣ Run the app

    npm run dev
    

  

🌙 Dark Mode
------------

   Toggle button available in Navbar
   Uses Tailwind darkMode: 'class'
   Theme persists using localStorage

  

🔐 Protected Routes
-------------------

Routes like:

   /cart
   /checkout
   /admin/

are protected using ProtectedRoute.jsx.

  

🧩 Future Enhancements
----------------------

   💳 Payment Gateway Integration
   🔗 Blockchain-based Security (planned)
   📦 Order History
   🔍 Search & Filters
   ⭐ Product Reviews

  

📸 Screenshots (Optional)
-------------------------

Add screenshots here

  

🤝 Contributing
---------------

Contributions are welcome!

    fork → clone → make changes → pull request
    

  

📄 License
----------

This project is licensed under the MIT License.

  

👨‍💻 Author
------------

Palkesh Shrivas

  

⭐ Support
---------

If you like this project:

   Star ⭐ the repo
   Share it with others