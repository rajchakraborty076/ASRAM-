import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import StudentNotices from './pages/student/NoticeList';
import StudentClubs from './pages/student/ClubDirectory';
import StudentClubDetails from './pages/student/ClubDetails';
import StudentClubEnroll from './pages/student/ClubEnrollmentForm';
import StudentMyEnrollments from './pages/student/MyEnrollments';
import StudentFacilities from './pages/student/FacilityList';
import StudentFacilityDetail from './pages/student/FacilityDetail';
import StudentEvents from './pages/student/EventsPage';
import StudentProfile from './pages/student/Profile';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminManageUsers from './pages/admin/ManageUsers';
import AdminManageClubs from './pages/admin/ManageClubs';
import AdminClubForm from './pages/admin/ClubForm';
import AdminManageEnrollments from './pages/admin/ManageEnrollments';
import AdminManageNotices from './pages/admin/ManageNotices';
import AdminNoticeForm from './pages/admin/NoticeForm';
import AdminManageFacilities from './pages/admin/ManageFacilities';
import AdminFacilityForm from './pages/admin/FacilityForm';
import AdminManageEvents from './pages/admin/ManageEvents';
import AdminEventForm from './pages/admin/EventForm';
import AdminReports from './pages/admin/Reports';
import AdminManageLogs from './pages/admin/ManageLogs';

import './index.css';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Protected Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={['student', 'admin', 'faculty']}>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="notices" element={<StudentNotices />} />
            <Route path="clubs" element={<StudentClubs />} />
            <Route path="clubs/:id" element={<StudentClubDetails />} />
            <Route path="clubs/:id/enroll" element={<StudentClubEnroll />} />
            <Route path="enrollments" element={<StudentMyEnrollments />} />
            <Route path="facilities" element={<StudentFacilities />} />
            <Route path="facilities/:id" element={<StudentFacilityDetail />} />
            <Route path="events" element={<StudentEvents />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          {/* Admin / Faculty Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin', 'faculty']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="clubs" element={<AdminManageClubs />} />
            <Route path="clubs/new" element={<AdminClubForm />} />
            <Route path="clubs/:id/edit" element={<AdminClubForm />} />
            <Route path="enrollments" element={<AdminManageEnrollments />} />
            <Route path="notices" element={<AdminManageNotices />} />
            <Route path="notices/new" element={<AdminNoticeForm />} />
            <Route path="notices/:id/edit" element={<AdminNoticeForm />} />
            <Route path="events" element={<AdminManageEvents />} />
            <Route path="events/new" element={<AdminEventForm />} />
            <Route path="events/:id/edit" element={<AdminEventForm />} />
            <Route path="reports" element={<AdminReports />} />

            {/* Admin Only Routes */}
            <Route
              path="users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="facilities"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminManageFacilities />
                </ProtectedRoute>
              }
            />
            <Route
              path="facilities/new"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminFacilityForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="facilities/:id/edit"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminFacilityForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="logs"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminManageLogs />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 404 Route */}
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
