import React, { createContext, useContext, useState } from 'react';

const rolePermissions = {
  'مسئول ثبت سفارش': ['store_accounting'],
  'مسئول برنامه‌ریزی': ['formula_management'],
  'مدیر عامل': ['all'],
  'بازرگانی': ['price_update', 'orders_view'],   // دو مجوز جدید
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (role) => {
    setUser({ role });
  };

  const logout = () => {
    setUser(null);
  };

  const hasPermission = (requiredPermission) => {
    if (!user) return false;
    const perms = rolePermissions[user.role] || [];
    return perms.includes('all') || perms.includes(requiredPermission);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};