// src/hooks/usePersistedState.js
import { useState } from 'react';
import { loadData, saveData } from '../utils/storageUtils';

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