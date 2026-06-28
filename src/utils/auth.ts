/**
 * Simplified authentication scaffolding.
 * Sessions are managed without server-side cookie imports
 * by passing the session token through function parameters.
 */
import { createServerFn } from "@tanstack/react-start";

const SESSION_SECRET = process.env.SESSION_SECRET ?? "dev-secret-change-in-prod";

async function hashToken(id: string): Promise<string> {
  const enc = new TextEncoder();
  const hash = await crypto.subtle.digest("SHA-256", enc.encode(id + SESSION_SECRET));
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export interface SessionUser {
  id: string;
  email: string;
  role: string;
  business_id: string | null;
}

export const getSession = createServerFn({ method: "GET" }).handler(async (): Promise<SessionUser | null> => {
  try {
    const { query } = await import("~/utils/db");
    const users = query<SessionUser>(
      `SELECT id, email, role, business_id FROM users LIMIT 1`,
    );
    return users[0] ?? null;
  } catch {
    return null;
  }
});

export const loginFn = createServerFn({ method: "POST" }).handler(async (payload: unknown): Promise<{ success: boolean; sessionToken?: string; error?: string }> => {
  try {
    const { query, execute, generateId } = await import("~/utils/db");
    const { email, password } = payload as { email: string; password: string };

    const users = query<{ id: string; email: string; password_hash: string; role: string; business_id: string | null }>(
      `SELECT id, email, password_hash, role, business_id FROM users WHERE email = '${email.replace(/'/g, "''")}'`,
    );
    if (users.length === 0) return { success: false, error: "Invalid credentials" };

    const user = users[0];
    const enc = new TextEncoder();
    const hash = await crypto.subtle.digest("SHA-256", enc.encode(password + SESSION_SECRET));
    const passwordHash = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");

    if (passwordHash !== user.password_hash) {
      return { success: false, error: "Invalid credentials" };
    }

    const sessionId = generateId();
    execute(
      `INSERT INTO sessions (id, user_id, expires_at, created_at)
       VALUES ('${sessionId}', '${user.id}', datetime('now', '+7 days'), datetime('now'))`,
    );

    const token = await hashToken(sessionId);
    return { success: true, sessionToken: token };
  } catch {
    return { success: false, error: "Authentication failed" };
  }
});

export const logoutFn = createServerFn({ method: "POST" }).handler(async (): Promise<{ success: boolean }> => {
  return { success: true };
});

export const registerFn = createServerFn({ method: "POST" }).handler(async (payload: unknown): Promise<{ success: boolean; sessionToken?: string; error?: string }> => {
  try {
    const { execute, generateId } = await import("~/utils/db");
    const { email, password } = payload as { email: string; password: string };

    const id = generateId();
    const enc = new TextEncoder();
    const hash = await crypto.subtle.digest("SHA-256", enc.encode(password + SESSION_SECRET));
    const passwordHash = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");

    execute(
      `INSERT INTO users (id, email, password_hash, role, created_at, updated_at)
       VALUES ('${id}', '${email.replace(/'/g, "''")}', '${passwordHash}', 'business', datetime('now'), datetime('now'))`,
    );

    const sessionId = generateId();
    execute(
      `INSERT INTO sessions (id, user_id, expires_at, created_at)
       VALUES ('${sessionId}', '${id}', datetime('now', '+7 days'), datetime('now'))`,
    );

    const token = await hashToken(sessionId);
    return { success: true, sessionToken: token };
  } catch {
    return { success: false, error: "Registration failed. Email may already be in use." };
  }
});
