function calculateLunch(confirmed, served, unservedKg, plateKg) {
  const inputs = [confirmed, served, unservedKg, plateKg];
  if (!inputs.every(value => Number.isFinite(value) && value >= 0)) {
    throw new Error("Enter a non-negative number for each field.");
  }
  if (!Number.isSafeInteger(confirmed) || !Number.isSafeInteger(served) || served === 0) {
    throw new Error("Use whole numbers for attendance and at least one meal served.");
  }
  return {
    gap: served - confirmed,
    unserved: 1000 * unservedKg / served,
    plate: 1000 * plateKg / served
  };
}
if (typeof module !== "undefined") module.exports = calculateLunch;
