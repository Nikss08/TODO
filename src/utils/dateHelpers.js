export function formatToday() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatMonth() {
  return new Date().toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

export function currentYear() {
  return new Date().getFullYear();
}
