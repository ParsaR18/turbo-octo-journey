// src/utils/index.js
import { loadData, saveData, usePersistedState } from './storageUtils';
import { getTodayDate as getTodayDatePersian } from './getTodayDate';
import { generateNumericCode } from './generateNumericCode';
import { reindexArray } from './reindexArray';
import { calculateTotal } from './calculateTotal';
import { generateUniqueCode } from './generateUniqueCode';
import { useMessage } from '../hooks/useMessage';

// توابع اصلی
export {
  loadData,
  saveData,
  usePersistedState,
  getTodayDatePersian as getTodayDate,
  generateNumericCode,
  reindexArray,
  calculateTotal,
  generateUniqueCode,
  useMessage,
};

// Helper برای ترکیب داده‌ها (با پشتیبانی از localStorage)
export const loadCombinedData = (key, fallback, idField) => {
  const stored = loadData(key, []);
  const combined = [...fallback];
  stored.forEach(item => {
    if (!combined.some(f => f[idField] === item[idField])) {
      combined.push(item);
    }
  });
  return combined;
};