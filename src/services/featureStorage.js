// EXPENSA additive feature storage. Existing Supabase/auth services are not changed.
const PREFIX = "expensa:features:v1:";
const allowed = new Set(["budgets", "savings", "reminders"]);
function storageKey(userId, section) {
  if (!userId) throw new Error("A signed-in user is required.");
  if (!allowed.has(section)) throw new Error("Unsupported feature storage section.");
  return `${PREFIX}${userId}:${section}`;
}
export function readFeatureItems(userId, section) {
  try {
    const raw = localStorage.getItem(storageKey(userId, section));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Unable to read EXPENSA feature data:", error);
    return [];
  }
}
export function writeFeatureItems(userId, section, items) {
  localStorage.setItem(storageKey(userId, section), JSON.stringify(items));
  return items;
}
