export const generateNumericCode = (items, key, start = 1000) => {
  if (!items || items.length === 0) return start;
  return Math.max(...items.map(item => item[key])) + 1;
};