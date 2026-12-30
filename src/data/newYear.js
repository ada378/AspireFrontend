// New Year decoration. It switches itself off after `end` (India time).
// Next year: change NEW_YEAR, start and end.
export const NEW_YEAR = 2027;
const start = new Date('2026-12-30T00:00:00+05:30');
const end = new Date('2027-01-06T00:00:00+05:30');
const midnight = new Date(`${NEW_YEAR}-01-01T00:00:00+05:30`);

export const isNewYearSeason = (now = new Date()) => now >= start && now < end;

// Milliseconds left until the New Year in India; 0 once it has begun
export const msToNewYear = (now = new Date()) => Math.max(midnight - now, 0);
