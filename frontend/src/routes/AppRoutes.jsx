import { Routes, Route } from "react-router-dom";

// Public pages
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";
import AllPodcasts from "../pages/public/AllPodcasts";
import PodcastDetails from "../pages/public/PodcastDetails";
import NotFound from "../pages/public/NotFound";

// User pages
import MyChannel from "../pages/user/MyChannel";
import UploadPodcast from "../pages/user/UploadPodcast";
import EditPodcast from "../pages/user/EditPodcast";
import MyPodcasts from "../pages/user/MyPodcasts";

// Admin pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManagePodcasts from "../pages/admin/ManagePodcasts";

// Protected routes
import ProtectedRoute from "../components/protected/ProtectedRoute";
import AdminRoute from "../components/protected/AdminRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/podcasts" element={<AllPodcasts />} />
      <Route path="/podcast/:id" element={<PodcastDetails />} />

      {/* User Protected Routes */}
      <Route
        path="/my-channel"
        element={
          <ProtectedRoute>
            <MyChannel />
          </ProtectedRoute>
        }
      />

      <Route
        path="/upload-podcast"
        element={
          <ProtectedRoute>
            <UploadPodcast />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-podcast/:id"
        element={
          <ProtectedRoute>
            <EditPodcast />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-podcasts"
        element={
          <ProtectedRoute>
            <MyPodcasts />
          </ProtectedRoute>
        }
      />

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/podcasts"
        element={
          <AdminRoute>
            <ManagePodcasts />
          </AdminRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;