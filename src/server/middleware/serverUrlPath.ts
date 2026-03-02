import { inspect } from "util";
import type { Request, Response, NextFunction } from "express";

const { SITE_URL } = process.env;

interface UserPreferencesCookie {
  countryCode?: string;
  storeLocale?: string;
  [key: string]: unknown;
}

/** Request shape used by ServerURL (Express Request with cookies). */
interface ServerURLRequest {
  protocol: string;
  originalUrl: string;
  get(name: string): string | undefined;
  cookies: Record<string, string | undefined>;
}

// Not Used, but adding
export const getValidCountryCodeFromStoreLocale = (
  storeLocale = "",
): string => {
  return storeLocale.replace(/en-/, "").toUpperCase(); // transform `en-mx` => `MX`
};

export const getStoreLocaleFromURL = (url: string): string => {
  const [_match, storeLocale] = url.match(/~*^\/(en-[a-z]{2})(?:$|\/)/i) || [];
  return storeLocale || "";
};

/**
 * Custom URL parser for server requests.
 * We never serve with STORE_LOCALE in the path; this provides a clean SERVER PATH
 * and keeps user preferences (including store locale) for the USER PREFERENCES cookie.
 */
class ServerURL extends URL {
  base: string;

  originalUrl: string;

  constructor(req: ServerURLRequest) {
    const host = req.get("host") ?? "";
    const fullUrl = `${req.protocol}://${host}${req.originalUrl}`;
    super(fullUrl, SITE_URL ?? "");
    this.base = SITE_URL ?? "";
    this.originalUrl = req.originalUrl;
  }

  /**
   * Path without the leading store-locale segment (e.g. /en-mx/paintings/abstract → /paintings/abstract).
   */
  get serverPath(): string {
    const pathname = this.pathname;
    const storeLocale = getStoreLocaleFromURL(pathname);
    const hasLocale = !!storeLocale;
    if (hasLocale) {
      // Strip first segment (store locale, e.g. /en-mx)
      const withoutLocale = pathname.replace(/^\/[^/]+/, "") || "/";
      return withoutLocale;
    }
    return pathname;
  }

  [inspect.custom](): string {
    const res: Record<string, unknown> = {};
    for (const key of Object.keys(this)) {
      res[key] = (this as Record<string, unknown>)[key];
    }
    return `ServerURL ${inspect(res)}`;
  }
}

export interface RequestWithLocation extends Request {
  location: ServerURL;
  url: string;
  path: string;
  isAPICall: boolean;
}

const serverUrlPathMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const location = new ServerURL(req as ServerURLRequest);
  const r = req as RequestWithLocation;
  r.location = location;
  r.url = location.serverPath;
  // r.path = location.serverPath;
  r.isAPICall = r.url.search(/api\//) > -1;
  next();
};

export default serverUrlPathMiddleware;
