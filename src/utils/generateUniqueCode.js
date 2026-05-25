export const generateUniqueCode = (prefix, existingCodes, start, end) => {
  for (let i = start; i <= end; i++) {
    const code = `${prefix}${i}`;
    if (!existingCodes.includes(code)) {
      return code;
    }
  }
  return null;
};