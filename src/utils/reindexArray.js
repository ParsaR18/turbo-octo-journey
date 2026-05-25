export const reindexArray = (arr, key = 'rowId') =>
  arr.map((item, index) => ({ ...item, [key]: index + 1 }));