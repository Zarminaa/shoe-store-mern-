import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import PrivateRoute from "./components/PrivateRoute";
import CheckoutPage from "./pages/Checkout"; // ✅ imported correctly
import StripePayment from "./pages/StripePayment";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import OrdersReceived from "./pages/OrdersReceived"; 

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<PrivateRoute admin={true}><AdminDashboard /></PrivateRoute>} />
        <Route path="/checkout" element={<PrivateRoute><CheckoutPage /></PrivateRoute>} /> {/* ✅ use CheckoutPage */}
        <Route path="/pay/:id" element={<PrivateRoute><StripePayment /></PrivateRoute>} />
        <Route path="/order-success/:id" element={<PrivateRoute><OrderSuccess /></PrivateRoute>} />
         <Route path="/myorders" element={<PrivateRoute><MyOrders /></PrivateRoute>} />
         <Route path="/orders-received" element={<PrivateRoute admin={true}><OrdersReceived /></PrivateRoute>} />

      </Routes>
    </Router>
  );
}

export default App;
