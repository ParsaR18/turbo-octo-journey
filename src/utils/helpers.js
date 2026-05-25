import { useState, useCallback } from 'react';
import { loadData } from './storageUtils';

/**
 * تاریخ امروز به فرمت YYYY-MM-DD
 */
export const getTodayDate = () => new Date().toISOString().slice(0, 10);

/**
 * تولید کد عددی یکتا بر اساس بزرگترین مقدار در یک فیلد
 * @param {Array} items آرایه آیتم‌ها
 * @param {string} key کلید فیلد (مثلاً 'کد سفارش')
 * @param {number} start عدد شروع در صورت خالی بودن آرایه
 * @returns {number}
 */
export const generateNumericCode = (items, key, start = 1000) => {
  if (!items || items.length === 0) return start;
  return Math.max(...items.map(item => item[key])) + 1;
};

/**
 * بازنویسی اندیس‌های یک آرایه (برای شماره ردیف پس از حذف)
 * @param {Array} arr
 * @param {string} key کلید اندیس (پیش‌فرض 'rowId')
 * @returns {Array}
 */
export const reindexArray = (arr, key = 'rowId') =>
  arr.map((item, index) => ({ ...item, [key]: index + 1 }));

/**
 * محاسبه مجموع (قیمت * تعداد) در یک آرایه
 * @param {Array} items
 * @param {string} priceKey کلید قیمت واحد
 * @param {string} qtyKey کلید تعداد
 * @returns {number}
 */
export const calculateTotal = (items, priceKey = 'unitPrice', qtyKey = 'quantity') =>
  items.reduce((sum, item) => sum + (item[priceKey] || 0) * (item[qtyKey] || 0), 0);

/**
 * ترکیب داده‌های اولیه (fallback) با داده‌های localStorage بر اساس یک فیلد یکتا
 * @param {string} key کلید localStorage
 * @param {Array} fallback داده‌های پیش‌فرض
 * @param {string} idField کلید یکتا
 * @returns {Array}
 */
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

/**
 * پیدا کردن اولین کد یکتا در یک بازه با پیشوند
 * @param {string} prefix پیشوند مانند "B-"
 * @param {string[]} existingCodes کدهای موجود
 * @param {number} start عدد شروع
 * @param {number} end عدد پایان
 * @returns {string|null}
 */
export const generateUniqueCode = (prefix, existingCodes, start, end) => {
  for (let i = start; i <= end; i++) {
    const code = `${prefix}${i}`;
    if (!existingCodes.includes(code)) {
      return code;
    }
  }
  return null;
};

/**
 * هوک مدیریت پیام‌های Alert
 * @returns {[object|null, Function, Function]} [message, setMessage, clearMessage]
 */
export const useMessage = () => {
  const [message, setMessage] = useState(null);
  const clearMessage = useCallback(() => setMessage(null), []);
  return [message, setMessage, clearMessage];
};