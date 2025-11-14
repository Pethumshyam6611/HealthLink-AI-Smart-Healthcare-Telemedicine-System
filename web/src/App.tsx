import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { lazy, Suspense } from 'react';

// Layouts
import MainLayout from './components/layouts/MainLayout';
import AuthLayout from './components/layouts/AuthLayout';

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Lazy load pages for better performance
const LandingPage = lazy(() => import('./pages/Landing'));
const LoginPage = lazy(() => import('./pages/auth/Login'));
const RegisterPage = lazy(() => import('./pages/auth/Register'));
const PatientDashboard = lazy(() => import('./pages/patient/Dashboard'));
const DoctorDashboard = lazy(() => import('./pages/doctor/Dashboard'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AppointmentBooking = lazy(() => import('./pages/appointments/Booking'));
const VideoConsultation = lazy(() => import('./pages/consultation/VideoCall'));
const AIAssistant = lazy(() => import('./pages/ai/Assistant'));
const HealthRecords = lazy(() => import('./pages/records/HealthRecords'));
const Profile = lazy(() => import('./pages/profile/Profile'));

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#ffffff',
            color: '#0A2E5D',
            borderRadius: '18px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
          },
          success: {
            iconTheme: {
              primary: '#00897B',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#E53935',
              secondary: '#ffffff',
            },
          },
        }}
      />

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Protected routes */}
          <Route element={<MainLayout />}>
            {/* Patient routes */}
            <Route path="/patient/dashboard" element={<PatientDashboard />} />

            {/* Doctor routes */}
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

            {/* Admin routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />

            {/* Common routes */}
            <Route path="/appointments/book" element={<AppointmentBooking />} />
            <Route path="/consultation/:id" element={<VideoConsultation />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/health-records" element={<HealthRecords />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
