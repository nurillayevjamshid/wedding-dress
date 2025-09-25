
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdminContext } from '../contexts/AdminContext';
import { ROUTES } from '../constants';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAdminContext();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.ADMIN_LOGIN} replace />;
  }

  return children;
};

export default ProtectedRoute;
