import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

// Public
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Customer
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Farmers from "./pages/Farmers";
import Customers from "./pages/Customers";
import Settings from "./pages/Settings";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";
import OrderSuccess from "./pages/OrderSuccess";
import FarmerProfile from "./pages/FarmerProfile";

// Admin
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminFarmers from "./pages/admin/AdminFarmers";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminOrderDetails from "./pages/admin/AdminOrderDetails";
import AdminFarmerProducts from "./pages/admin/AdminFarmerProducts";


function App() {
  return (
    <BrowserRouter  basename="/Local_Farm">
      <Navbar />

      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />


        {/* =========================
            CUSTOMER ROUTES
        ========================= */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/farmers"
          element={<Farmers />}
        />

        <Route
          path="/customers"
          element={<Customers />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/orders"
          element={<MyOrders />}
        />

        <Route
          path="/orders/:orderId"
          element={<OrderDetails />}
        />

        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />
        <Route
  path="/farmers/:farmerId"
  element={<FarmerProfile />}
/>


        {/* =========================
            ADMIN ROUTES
        ========================= */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <AdminRoute>
              <AdminProducts />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/farmers"
          element={
            <AdminRoute>
              <AdminFarmers />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <AdminOrders />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/orders/:orderId"
          element={
            <AdminRoute>
              <AdminOrderDetails />
            </AdminRoute>
          }
        />
        <Route
  path="/admin/farmers/:id/products"
  element={<AdminFarmerProducts />}
/>
        


      </Routes>
    </BrowserRouter>
  );
}

export default App;