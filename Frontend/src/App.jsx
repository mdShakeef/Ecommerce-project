import React from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import AdminLogin from "./pages/AdminLogin";
import Checkout from "./pages/Checkout";
import ProductPage from "./pages/Product";
import Profile from "./pages/Profile";

import MainLayout from "./layouts/MainLayout";
import PageWrapper from "./components/PageWrapper";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import ManageOrders from "./pages/admin/ManageOrders";

import ProtectedRoute from "./components/ProtectedRoute";

// Admin Layout - Only admins can access
const AdminLayout = () => (
  <ProtectedRoute adminOnly={true}>
    <Outlet />
  </ProtectedRoute>
);

// Customer Layout - Only customers (non-admins) can access
const CustomerLayout = () => (
  <ProtectedRoute customerOnly={true}>
    <Outlet />
  </ProtectedRoute>
);

function App() {
  const location = useLocation();

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes - Anyone can access */}
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
          <Route path="/admin/login" element={<PageWrapper><AdminLogin /></PageWrapper>} />

          {/* Customer-Only Routes - Admins will be redirected to /admin */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/product/:id" element={<PageWrapper><ProductPage /></PageWrapper>} />
            <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
            <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
            <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          </Route>

          {/* Admin-Only Routes - Customers cannot access */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<PageWrapper><AdminDashboard /></PageWrapper>} />
            <Route path="manage-products" element={<PageWrapper><ManageProducts /></PageWrapper>} />
            <Route path="manage-orders" element={<PageWrapper><ManageOrders /></PageWrapper>} />
          </Route>
        </Routes>
      </AnimatePresence>
    </MainLayout>
  );
}

export default App;
