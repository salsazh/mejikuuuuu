const ADMIN_SESSION_KEY = "mejiku-admin-session-v1";

export const ADMIN_LOGIN_PATH = "/login";

const ADMIN_EMAILS = [
  "admin@mejiku.com",
  "admin@mejiku.id",
  "admin@mejiku.co.id",
];

export function isAdminEmail(email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  return ADMIN_EMAILS.includes(cleanEmail);
}

export function saveAdminSessionFromEmail(email) {
  if (typeof window === "undefined") return null;

  const cleanEmail = String(email || "").trim().toLowerCase();

  if (!isAdminEmail(cleanEmail)) return null;

  const session = {
    email: cleanEmail,
    name: "Admin Mejiku",
    role: "Super Admin",
    loggedInAt: new Date().toISOString(),
  };

  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));

  return session;
}

export function getAdminSession() {
  if (typeof window === "undefined") return null;

  try {
    const saved = localStorage.getItem(ADMIN_SESSION_KEY);

    if (!saved) return null;

    const session = JSON.parse(saved);

    if (!isAdminEmail(session?.email)) return null;

    return session;
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ADMIN_SESSION_KEY);
}