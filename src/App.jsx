import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Components/Home";
import About from "./Components/About";
import Cart from "./Components/Cart";
import Gallery from "./Components/Gallery";
import Contact from "./Components/Contact";
import ProductDetail from "./Components/ProductDetail";

import AdminLogin from "./Components/admin/AdminLogin";
import Sidebar from "./Components/admin/Sidebar";
import AdminDashboard from "./Components/admin/AdminDashboard";
import Users from "./Components/admin/Users";
import AddUser from "./Components/admin/AddUser";
import Products from "./Components/admin/Products";
import AddProduct from "./Components/admin/AddProduct";

function Website({ cart, setCart }) {
  return (
    <>
      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route
          path="/gallery"
          element={
            <Gallery
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="/product/:id"
          element={
            <ProductDetail
              cart={cart}
              setCart={setCart}
            />
          }
        />

      </Routes>

      <Footer />
    </>
  );
}

function App() {

  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>

      <Routes>

        {/* Website */}
        <Route
          path="/*"
          element={
            <Website
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={<AdminLogin />}
        />

        {/* Admin Panel */}
        <Route path="/admin" element={<Sidebar />}>

          <Route
            index
            element={<AdminDashboard />}
          />

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="add-product"
            element={<AddProduct />}
          />

          <Route
            path="add-product/:id"
            element={<AddProduct />}
          />

          <Route
            path="users"
            element={<Users />}
          />

          <Route
            path="add-user"
            element={<AddUser />}
          />

          <Route
            path="add-user/:id"
            element={<AddUser />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;
