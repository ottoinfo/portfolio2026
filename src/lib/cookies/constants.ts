const {
  COOKIE_DOMAIN = "localhost",
  COOKIE_MAX_AGE = 365,
  VISITOR_COOKIE_NAME = "vc",
} = process.env;

export const DOMAIN = `.${COOKIE_DOMAIN}`;
export const MAX_AGE = COOKIE_MAX_AGE; // Days -> 1 years
export const VISITOR_COOKIE = VISITOR_COOKIE_NAME;
