// src/utils/storageUtils.js
import { useState } from 'react';

export const loadData = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

export const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving to localStorage', e);
  }
};

export const usePersistedState = (key, fallback) => {
  const [state, setState] = useState(() => loadData(key, fallback));

  const setPersistedState = (value) => {
    setState(prev => {
      const newValue = typeof value === 'function' ? value(prev) : value;
      saveData(key, newValue);
      return newValue;
    });
  };

  return [state, setPersistedState];
};