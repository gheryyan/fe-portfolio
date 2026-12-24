// "Backend, UI Design" -> ["Backend", "UI Design"]
export function splitRoles(role) {
  return (role || "")
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean);
}

// 3 -> "03": the two-digit index used across the site.
export const pad2 = (n) => String(n).padStart(2, "0");
