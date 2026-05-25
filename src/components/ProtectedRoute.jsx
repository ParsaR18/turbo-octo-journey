import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, requiredPermission }) => {
  const { user, hasPermission } = useAuth();

  if (!user) {
    // کاربر وارد نشده → هدایت به خانه
    return <Navigate to="/" replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    // کاربر مجوز لازم را ندارد → پیام یا هدایت
    return (
      <div className="text-center mt-5">
        <h3>⛔ شما مجوز دسترسی به این صفحه را ندارید.</h3>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;