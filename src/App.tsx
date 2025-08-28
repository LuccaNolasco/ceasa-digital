import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './components/Auth/AuthPage';
import HomePage from './pages/HomePage';
import ProducerDashboard from './pages/ProducerDashboard';
import DeliveryDashboard from './pages/DeliveryDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { UserType } from './types/auth';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  cpf: string;
  userType: UserType;
  isProfileComplete: boolean;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Função para lidar com login bem-sucedido
  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  // Função para determinar a rota baseada no tipo de usuário
  const getDashboardRoute = (userType: UserType) => {
    switch (userType) {
      case 'cliente':
        return '/home';
      case 'produtor':
        return '/producer';
      case 'entregador':
        return '/delivery';
      case 'admin':
        return '/admin';
      default:
        return '/home';
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
                <Navigate to={getDashboardRoute(user?.userType || 'cliente')} replace /> : 
                <AuthPage onLoginSuccess={handleLoginSuccess} />
            } 
          />
          <Route 
            path="/home" 
            element={
              isAuthenticated ? 
                <HomePage user={user} onLogout={handleLogout} /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/producer" 
            element={
              isAuthenticated && user?.userType === 'produtor' ? 
                <ProducerDashboard user={user} /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/delivery" 
            element={
              isAuthenticated && user?.userType === 'entregador' ? 
                <DeliveryDashboard user={user} /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/admin" 
            element={
              isAuthenticated && user?.userType === 'admin' ? 
                <AdminDashboard user={user} /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={isAuthenticated ? getDashboardRoute(user?.userType || 'cliente') : "/login"} replace />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
