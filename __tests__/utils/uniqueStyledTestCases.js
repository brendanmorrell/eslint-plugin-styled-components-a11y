module.exports = (cases) => {
  const seen = new Set();
  return cases.filter((testCase) => {
    const key = JSON.stringify(testCase);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
