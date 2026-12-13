// Chhote helper functions: status/priority ke naam aur dates ko sundar format me dikhana.

export const STATUS_LABELS = {
  todo: "Karna hai",
  "in-progress": "Chal raha hai",
  done: "Ho gaya",
};

export const PRIORITY_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

// Jaise: 13 Dec 2026
export function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// Due date sirf din ki hoti hai, isliye UTC me dikhate hain taaki ek din aage-peeche na ho
export function formatDueDate(value) {
  if (!value) return "Koi date nahi";
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// Date input ke liye "YYYY-MM-DD" format
export function toInputDate(value) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

// Kya task ki due date nikal chuki hai (aur task abhi pura nahi hua)?
export function isOverdue(task) {
  if (!task.dueDate || task.status === "done") return false;
  const today = new Date().toISOString().slice(0, 10);
  return toInputDate(task.dueDate) < today;
}
