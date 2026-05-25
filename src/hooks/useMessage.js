// src/hooks/useMessage.js
import { useState, useCallback } from 'react';

export const useMessage = () => {
  const [message, setMessage] = useState(null);
  const clearMessage = useCallback(() => setMessage(null), []);
  return [message, setMessage, clearMessage];
};