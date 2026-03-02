const { APP_ENV, NODE_ENV } = process.env
const isDev = NODE_ENV === 'development' || APP_ENV === 'local'

/** Options passed to custom error constructors */
export interface ErrorData {
  endpoint?: string
  message?: string
  type?: string
  statusCode?: number
  resourceType?: string
  params?: string[]
  stack?: string
  log?: boolean
  slack?: boolean
  [key: string]: unknown
}

// Constants for ERRORS
export const ERRORS = {
  API: 'ApiError',
  ALGOLIA: 'AlgoliaError',
  AUTHENTICATION: 'AuthenticationError',
  CAPTCHA: 'CaptchaError',
  CURATION_ACCESS: 'CurationApiError',
  DELETED_RESOURCE: 'DeletedResourceError',
  EMAIL_VERIFICATION: 'EmailVerificationError',
  INVALID_PARAM: 'InvalidParamError',
  INVALID_RESPONSE: 'InvalidResponseError',
  INVALID_ROUTE: 'InvalidRouteError',
  INVALID_SESSION: 'InvalidSessionError',
  LEGACY: 'LegacyError',
  LOGIN: 'LoginError',
  PALETTE: 'PaletteError',
  PALETTE_TIMEOUT: 'PaletteTimeoutError',
  PALETTE_VALIDATION: 'PaletteValidationError',
  PARAMS: 'MissingParamsError',
  PRIVATE: 'PrivateResourceError',
  REPORT: 'ReportError',
  ROUTE: 'RouteError',
  TOKEN: 'TokenError',
  UNKNOWN_API: 'UnknownAPIError',
  VALIDATE_ADMIN_SESSION: 'AdminError',
  XSS_ATTACK: 'XSSAttackError',
} as const

export const MESSAGES = {
  API: 'Easel API Error',
  ALGOLIA: 'Algolia Error',
  AUTHENTICATION: 'Authentication Error Redirect',
  CAPTCHA: 'Captcha Score Failed',
  DELETED_RESOURCE:
    'Deleted Resource Error ( ex: User, Artwork, Collection, ...etc )',
  EMAIL_VERIFICATION: 'Error Email Verification',
  FORWARD_REQUEST: 'unable to forward request',
  INVALID_PARAM: 'Invalid param format',
  INVALID_RESPONSE: 'Invalid/Bad Response from API',
  INVALID_ROUTE: 'Invalid Route',
  INVALID_SESSION: 'Error Validating Session',
  LEGACY: 'Legacy API Error',
  LOGIN: 'Login/Authentication Error',
  PARAMS: 'Missing Params',
  PRIVATE: 'Private Resource Error',
  ROUTE: 'Route does NOT exist OR you do NOT have permissions',
  UNKNOWN_API: 'Error Unknown API URL',
  VALIDATE_ADMIN_SESSION: 'Error Validating Admin',
  XSS_ATTACK: 'Invalid characters in route/path',
} as const

/** Custom messages for deleted resources (pages with res.local.ssr) */
export const DELETED = {
  artwork: "Oops! We're sorry but the artwork is no longer available.",
  collection:
    "Oops! We're sorry but the collection you requested has been deleted.",
  user: "Oops! We're sorry but the user no longer exists.",
} as const

// https://nodejs.org/api/errors.html
export class CustomError extends Error {
  declare data: ErrorData & { log: boolean; slack: boolean }

  constructor(data: ErrorData | string) {
    const message =
      typeof data === 'string' ? data : (data?.message as string) ?? 'Error'
    super(message)
    this.name = this.constructor.name
    this.data = { log: !!isDev, slack: false, ...(typeof data === 'object' ? data : {}) }
  }
}

export class AuthenticationError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.AUTHENTICATION}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.API, ...data }
  }
}

export class AdminError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(
      `${MESSAGES.VALIDATE_ADMIN_SESSION}: ${endpoint ?? 'Unknown Endpoint'}`
    )
    this.data = { ...this.data, type: ERRORS.VALIDATE_ADMIN_SESSION, ...data }
  }
}

export class AlgoliaError extends CustomError {
  constructor(data: ErrorData & { stack?: string }) {
    const { endpoint } = data
    super(`${MESSAGES.ALGOLIA}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, slack: true, type: ERRORS.ALGOLIA, ...data }
    this.stack = data.stack
  }
}

export class ApiError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.API}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.API, ...data }
  }
}

export class CaptchaError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.CAPTCHA}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, log: true, type: ERRORS.CAPTCHA, ...data }
  }
}

export class CurationApiError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.API}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.CURATION_ACCESS, ...data }
  }
}

export class DeletedResourceError extends CustomError {
  constructor(data: ErrorData = {}) {
    super(`${MESSAGES.DELETED_RESOURCE}`)
    this.data = {
      ...this.data,
      type: ERRORS.DELETED_RESOURCE,
      statusCode: 410,
      ...data,
    }
  }
}

export class EmailVerificationError extends CustomError {
  constructor(data: ErrorData = {}) {
    super(MESSAGES.LOGIN)
    this.data = { ...this.data, type: ERRORS.EMAIL_VERIFICATION, ...data }
  }
}

export class InvalidParamError extends CustomError {
  constructor(data: ErrorData = {}) {
    super(MESSAGES.INVALID_PARAM)
    this.data = { ...this.data, type: ERRORS.INVALID_PARAM, ...data }
  }
}

export class InvalidResponseError extends CustomError {
  constructor(data: ErrorData = {}) {
    super(MESSAGES.INVALID_RESPONSE)
    this.data = { ...this.data, type: ERRORS.INVALID_RESPONSE, ...data }
  }
}

export class InvalidRouteError extends CustomError {
  constructor(data: ErrorData = {}) {
    super(MESSAGES.INVALID_ROUTE)
    this.data = {
      ...this.data,
      log: !!isDev,
      type: ERRORS.INVALID_ROUTE,
      resourceType: 'endpoint',
      statusCode: 404,
      ...data,
    }
  }
}

export class InvalidSessionError extends CustomError {
  constructor(data: ErrorData = {}) {
    super(MESSAGES.LOGIN)
    this.data = { ...this.data, type: ERRORS.LOGIN, ...data }
  }
}

export class LegacyError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.LEGACY}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.LEGACY, ...data }
  }
}

export class LoginError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.LOGIN}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.LOGIN, ...data }
  }
}

export class MissingParamsError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.PARAMS}: ${endpoint ?? 'Unknown'}`)
    this.data = { ...this.data, type: ERRORS.PARAMS, ...data }
  }
}

export class PrivateResourceError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { message, endpoint } = data
    super(
      `${message ?? MESSAGES.PRIVATE}: ${endpoint ?? 'Unknown Endpoint'}`
    )
    this.data = { ...this.data, log: true, slack: true, ...data }
  }
}

export class RouteError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.ROUTE}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.API, ...data, statusCode: 404 }
  }
}

export class UnknownAPIError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.UNKNOWN_API}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, type: ERRORS.UNKNOWN_API, ...data }
  }
}

export class XSSAttackError extends CustomError {
  constructor(data: ErrorData = {}) {
    const { endpoint } = data
    super(`${MESSAGES.XSS_ATTACK}: ${endpoint ?? 'Unknown Endpoint'}`)
    this.data = { ...this.data, log: true, type: ERRORS.XSS_ATTACK, ...data }
  }
}
