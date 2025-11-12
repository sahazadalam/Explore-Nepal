import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Hotels from './pages/Hotels';
import Guides from './pages/Guides';
import Weather from './pages/Weather';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Feedback from './pages/Feedback';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

// Component to handle authentication redirects
const AuthRedirect = ({ children }) => {
  const { currentUser, isGuest } = useAuth();
  
  console.log('AuthRedirect - currentUser:', currentUser, 'isGuest:', isGuest);
  
  // If no user is logged in and not a guest, redirect to login
  if (!currentUser && !isGuest) {
    console.log('Redirecting to login...');
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function AppContent() {
  const { currentUser, isGuest } = useAuth();
  
  console.log('AppContent - currentUser:', currentUser, 'isGuest:', isGuest);

  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected routes - require authentication or guest access */}
          <Route path="/" element={
            <AuthRedirect>
              <Home />
            </AuthRedirect>
          } />
          <Route path="/destinations" element={
            <AuthRedirect>
              <Destinations />
            </AuthRedirect>
          } />
          <Route path="/hotels" element={
            <AuthRedirect>
              <Hotels />
            </AuthRedirect>
          } />
          <Route path="/guides" element={
            <AuthRedirect>
              <Guides />
            </AuthRedirect>
          } />
          <Route path="/weather" element={
            <AuthRedirect>
              <Weather />
            </AuthRedirect>
          } />
          <Route path="/feedback" element={
            <AuthRedirect>
              <Feedback />
            </AuthRedirect>
          } />
          
          {/* Admin only route */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all route - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;