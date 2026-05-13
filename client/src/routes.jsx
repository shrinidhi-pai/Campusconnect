import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Loader from './components/Loader/Loader';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home/Home'));
const Login = lazy(() => import('./pages/Login/Login'));
const Register = lazy(() => import('./pages/Register/Register'));
const BrowseItems = lazy(() => import('./pages/BrowseItems/BrowseItems'));
const ItemDetails = lazy(() => import('./pages/ItemDetails/ItemDetails'));
const About = lazy(() => import('./pages/About/About'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const PostItem = lazy(() => import('./pages/PostItem/PostItem'));
const ClaimRequests = lazy(() => import('./pages/ClaimRequests/ClaimRequests'));
const Profile = lazy(() => import('./pages/Profile/Profile'));
const MyItems = lazy(() => import('./pages/MyItems/MyItems'));
const AdminPanel = lazy(() => import('./pages/AdminPanel/AdminPanel'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

// Wrapper for Suspense
const SuspenseWrapper = ({ children }) => (
  <Suspense fallback={<Loader fullPage />}>
    {children}
  </Suspense>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<SuspenseWrapper><Home /></SuspenseWrapper>} />
      <Route path="/login" element={<SuspenseWrapper><Login /></SuspenseWrapper>} />
      <Route path="/register" element={<SuspenseWrapper><Register /></SuspenseWrapper>} />
      <Route path="/items" element={<SuspenseWrapper><BrowseItems /></SuspenseWrapper>} />
      <Route path="/items/:id" element={<SuspenseWrapper><ItemDetails /></SuspenseWrapper>} />
      <Route path="/about" element={<SuspenseWrapper><About /></SuspenseWrapper>} />

      {/* Protected User Routes */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <SuspenseWrapper><Dashboard /></SuspenseWrapper>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/post-item" 
        element={
          <ProtectedRoute>
            <SuspenseWrapper><PostItem /></SuspenseWrapper>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/claims" 
        element={
          <ProtectedRoute>
            <SuspenseWrapper><ClaimRequests /></SuspenseWrapper>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <SuspenseWrapper><Profile /></SuspenseWrapper>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/my-items" 
        element={
          <ProtectedRoute>
            <SuspenseWrapper><MyItems /></SuspenseWrapper>
          </ProtectedRoute>
        } 
      />

      {/* Protected Admin Routes */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requireAdmin={true}>
            <SuspenseWrapper><AdminPanel /></SuspenseWrapper>
          </ProtectedRoute>
        } 
      />

      {/* 404 Route */}
      <Route path="*" element={<SuspenseWrapper><NotFound /></SuspenseWrapper>} />
    </Routes>
  );
};

export default AppRoutes;
