import { loadData } from './storageUtils';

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