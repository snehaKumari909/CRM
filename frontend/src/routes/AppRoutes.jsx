import React from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Orders from "../pages/Orders";
import NewOrder from "../pages/NewOrder";
import Login from "../pages/Login";

const AppRoutes = () => {

  // Dummy Authentication
  const isAuthenticated = true;

  return (
    <Routes>

      {/* Login */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* Dashboard */}
      <Route
        path="/"
        element={
          isAuthenticated
            ? <Dashboard />
            : <Navigate to="/login" />
        }
      />

      {/* Orders */}
      <Route
        path="/orders"
        element={
          isAuthenticated
            ? <Orders />
            : <Navigate to="/login" />
        }
      />

      {/* New Order */}
      <Route
        path="/new-order"
        element={
          isAuthenticated
            ? <NewOrder />
            : <Navigate to="/login" />
        }
      />

    </Routes>
  );
};

export default AppRoutes;