import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import { useState } from "react";
import {ToastContainer} from 'react-toastify'
import Cart from "./pages/Cart";

function App() {

  const [cartItems, setCartItems] = useState([]);

  return (
    <BrowserRouter>
      <ToastContainer theme="dark" position="top-center"/>
      <NavBar cartItems={cartItems} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail cartItems={cartItems} setCartItems={setCartItems} /> } />
        <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;