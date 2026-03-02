import { DOMAIN } from "./constants";

const secondsPerDay = 60 * 60 * 24;
const defaultExpiration = 31;

/** Request-like object with optional cookies (e.g. Express Request). */
export interface GetCookieRequest {
  cookies?: Record<string, string | undefined>;
}

export interface GetCookieParams {
  req?: GetCookieRequest;
  name: string;
}

/** Response-like object with cookie method (e.g. Express Response). */
export interface SetCookieResponse {
  cookie(
    name: string,
    value: string,
    options?: {
      domain?: string;
      maxAge?: number;
      sameSite?: "lax";
      secure?: boolean;
      expires?: Date;
    },
  ): void;
}

export interface SetCookieParams {
  req?: unknown;
  res?: SetCookieResponse;
  name: string;
  value: string | (() => string);
  expiration?: number;
}

export interface DeleteCookieParams {
  req?: unknown;
  res?: SetCookieResponse;
  name: string;
}

/**
 * Get cookie from server (req.cookies) or browser (document.cookie).
 */
export function getCookie(params: GetCookieParams): string {
  const { req, name } = params;
  if (req?.cookies) {
    return req.cookies[name] ?? "";
  }
  if (typeof window !== "undefined") {
    const cookies = document.cookie.split(";");
    const found = cookies.find((item) => item.search(`${name}=`) > -1) ?? "";
    return found.split("=")[1] ?? "";
  }
  return "";
}

/**
 * Create or renew a cookie on server (res.cookie) or browser (document.cookie).
 */
export function setCookie(params: SetCookieParams): string {
  const { req, res, name, value, expiration } = params;
  const maxAge = (expiration ?? defaultExpiration) * secondsPerDay * 1000;
  const cookieValue = typeof value === "function" ? value() : (value ?? "");
  if (req && res) {
    res.cookie(name, cookieValue, {
      domain: DOMAIN,
      maxAge,
      sameSite: "lax",
      secure: true,
    });
  } else if (typeof window !== "undefined") {
    const cookie = `${name}=${cookieValue};domain=${DOMAIN};maxAge=${maxAge};path=/;`;
    document.cookie = cookie;
  }
  return cookieValue;
}

/**
 * Delete a cookie on server or browser.
 */
export function deleteCookie(params: DeleteCookieParams): void {
  const { req, res, name } = params;
  if (req && res) {
    res.cookie(name, "", { expires: new Date(0) });
  } else if (typeof window !== "undefined") {
    document.cookie = `${name}=;domain=${DOMAIN};expires=0;path=/;`;
  }
}

/**
 * Decode cookie value. Handles + as space and decodeURIComponent.
 * e.g. 'search+query%20%28correct%29' => 'search query (correct)'
 */
export function decodeCookie(value: string): string {
  return decodeURIComponent(value.replace(/\+/g, " "));
}

/**
 * Parse A/B test cookie value.
 * CookieValue => '01.03,02.04,06.38,'
 * Return => { '01': '03', '02': '04', '06': '38' }
 */
export function parseAbTestCookieValue(
  cookieValue: string | undefined,
): Record<string, string> {
  if (!cookieValue) {
    return {};
  }
  const parseValue: Record<string, string> = {};
  cookieValue.split(",").forEach((test) => {
    const [key, value] = test.split(".");
    if (key !== undefined && value !== undefined) {
      parseValue[key] = value;
    }
  });
  return parseValue;
}

/**
 * Get Google Analytics user id from _ga cookie.
 * @see https://stackoverflow.com/questions/16102436/what-are-the-values-in-ga-cookie
 */
export function getGoogleCookieUserId(): string {
  const googleUserCookie = getCookie({ name: "_ga" });
  const [version, domain, userId, timestamp] = (googleUserCookie || "").split(
    ".",
  );
  return `${userId ?? "0"}.${timestamp ?? "0"}`;
}
