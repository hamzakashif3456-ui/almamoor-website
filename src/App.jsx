import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/admin/AdminDashboard";
import WhatsAppButton from "./components/WhatsAppButton";
import Navbar from "./components/Navbar";
import AdminProducts from "./pages/admin/AdminProducts";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HelpCenter from "./pages/HelpCenter";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import WhyChooseUs from "./pages/WhyChooseUs";
import Quotation from "./pages/Quotation";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/helpcenter" element={<HelpCenter />} />
        <Route path="/why-choose-us" element={<WhyChooseUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/quotation" element={<Quotation />} />
        {/* Product Details */}
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;