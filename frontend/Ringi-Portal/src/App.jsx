// App.jsx
import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";

import UserProvider, { UserContext } from "./context/UserContext";

import VendorList from "./pages/VendorList";
import VendorRegistration from "./pages/VendorRegistration";
import CreateRequest from "./pages/CreateRequest";
import RequestList from "./pages/RequestList";
import RequestDetails from "./pages/RequestDetails";
import AuditLogs from "./pages/AuditLogs";
import VendorDetails from "./pages/VendorDetails";
import EditRequest from "./pages/EditRequest";
// ✅ Later will add Request List and Create Request

const ProtectedRoute = ({ children }) => {
  const { user, loadingUser } = useContext(UserContext);

  if (loadingUser) {
    return (
      <div className="flex h-screen justify-center items-center text-lg">
        Checking session...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <UserProvider>
      <Router>
        <Routes>

          {/* ✅ PUBLIC ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ✅ PROTECTED ROUTES WITH LAYOUT */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="vendors/list" element={<VendorList />} />
            <Route path="vendors/register" element={<VendorRegistration />} />
            <Route path="requests/create" element={<CreateRequest />} />
            <Route path="requests/list" element={<RequestList />} />
            <Route path="requests/:id" element={<RequestDetails />} />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route path="app/vendors/:id" element={<VendorDetails />} />
            {/* <Route path="/requests/edit/:id" element={<CreateRequest isEdit />} /> */}
            <Route path="requests/edit/:id" element={<EditRequest />} />






            {/* <Route path="requests/list" element={<RequestList />} /> */}
            {/* <Route path="requests/create" element={<CreateRequest />} /> */}
          </Route>

          {/* ✅ IF ANY WRONG ROUTE → GO TO DASHBOARD */}
          <Route path="*" element={<Navigate to="/dashboard" />} />

        </Routes>
      </Router>
    </UserProvider>
  );
};

export default App;
