export const ADMIN_SESSION_COOKIE = "vs_admin_session";
export const ADMIN_SESSION_VALUE = "authenticated";

export function getAdminCredentials() {
  return {
    username: (process.env.ADMIN_USERNAME || "admin").trim(),
    email: (process.env.ADMIN_EMAIL || "admin@vijaisambhav.org").trim(),
    password: (process.env.ADMIN_PASSWORD || "Vijai@123").trim(),
  };
}

export function isValidAdminCredentials(identifier: string, password: string) {
  const { username, email, password: validPassword } = getAdminCredentials();
  const normalizedIdentifier = identifier.trim().toLowerCase();

  return (
    password === validPassword &&
    (normalizedIdentifier === username.toLowerCase() ||
      normalizedIdentifier === email.toLowerCase())
  );
}

export function sanitizeAdminRedirectPath(redirectTo?: string | null) {
  if (!redirectTo || !redirectTo.startsWith("/admin")) {
    return "/admin";
  }

  return redirectTo;
}
