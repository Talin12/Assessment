/**
 * Typed API client for the Task Management backend.
 *
 * `apiFetch` handles the base URL, JSON serialization, Bearer auth headers,
 * automatic access-token refresh on 401, and error normalization. Error
 * responses follow the backend envelope: { error: string, fields?: {...} }.
 */

import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setAccessToken,
} from "@/lib/token-storage";
import type { AuthResponse, User } from "@/types/auth";
import type { LoginInput, SignupInput } from "@/lib/validations/auth";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

/** Error thrown for non-2xx API responses. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly fields?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Skip the Authorization header (for public endpoints). */
  skipAuth?: boolean;
}

async function rawFetch(path: string, options: RequestOptions): Promise<Response> {
  const { body, headers, skipAuth, ...rest } = options;
  const token = skipAuth ? null : getAccessToken();

  return fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

/** Exchange the refresh token for a new access token. Returns false on failure. */
async function tryRefreshToken(): Promise<boolean> {
  const refresh = getRefreshToken();
  if (!refresh) return false;

  const response = await rawFetch("/auth/refresh/", {
    method: "POST",
    body: { refresh },
    skipAuth: true,
  });
  if (!response.ok) {
    clearTokens();
    return false;
  }

  const data = (await response.json()) as { access: string };
  setAccessToken(data.access);
  return true;
}

export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  let response = await rawFetch(path, options);

  // Access token expired — refresh once and retry the original request.
  if (response.status === 401 && !options.skipAuth && getRefreshToken()) {
    if (await tryRefreshToken()) {
      response = await rawFetch(path, options);
    }
  }

  if (!response.ok) {
    let message = response.statusText;
    let fields: Record<string, string[]> | undefined;
    try {
      const data = await response.json();
      if (typeof data?.error === "string") message = data.error;
      if (data?.fields) fields = data.fields;
    } catch {
      // Response body was not JSON; fall back to the status text.
    }
    throw new ApiError(response.status, message, fields);
  }

  if (response.status === 204) {
    return undefined as T;
  }
  return response.json() as Promise<T>;
}

// ---- Endpoints ----

/** Health check — verifies the backend and database are reachable. */
export function getHealth() {
  return apiFetch<{ status: string; database: string; time: string }>(
    "/health/",
    { skipAuth: true },
  );
}

export function signup(input: SignupInput) {
  return apiFetch<AuthResponse>("/auth/signup/", {
    method: "POST",
    body: input,
    skipAuth: true,
  });
}

export function login(input: LoginInput) {
  return apiFetch<AuthResponse>("/auth/login/", {
    method: "POST",
    body: input,
    skipAuth: true,
  });
}

export function getMe() {
  return apiFetch<{ user: User }>("/auth/me/");
}
