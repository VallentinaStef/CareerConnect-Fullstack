import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import SeekerDashboard from "./pages/SeekerDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import SavedJobs from "./pages/SavedJobs";
import Applications from "./pages/Applications";
import Profile from "./pages/Profile";
import CVBuilder from "./pages/CVBuilder";
import PostJob from "./pages/PostJob";
import ManageJobs from "./pages/ManageJobs";
import ManageApplicants from "./pages/ManageApplicants";
import CompanyProfile from "./pages/CompanyProfile";
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="JOB_SEEKER">
              <SeekerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer"
          element={
            <ProtectedRoute role="EMPLOYER">
              <EmployerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved"
          element={
            <ProtectedRoute role="JOB_SEEKER">
              <SavedJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applications"
          element={
            <ProtectedRoute role="JOB_SEEKER">
              <Applications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute role="JOB_SEEKER">
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cv-builder"
          element={
            <ProtectedRoute role="JOB_SEEKER">
              <CVBuilder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-job"
          element={
            <ProtectedRoute role="EMPLOYER">
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-jobs"
          element={
            <ProtectedRoute role="EMPLOYER">
              <ManageJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-applicants"
          element={
            <ProtectedRoute role="EMPLOYER">
              <ManageApplicants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/company-profile"
          element={
            <ProtectedRoute role="EMPLOYER">
              <CompanyProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={
            <main className="container page">
              <h1>Halaman tidak ditemukan</h1>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
