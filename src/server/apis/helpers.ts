import { Logger } from '../helpers'

const debugMode = process.env.DEBUG_MODE

/** Options for forwarded/sent requests (url, method, headers, etc.) */
interface RequestLibOptions {
  method?: string
  url?: string
  headers?: Record<string, string | string[] | undefined>
  [key: string]: unknown
}

export const successPayload = { payload: {}, success: true }
export const errorPayload = { payload: {}, success: false }

interface ErrorPayloadShape {
  payload: { errors?: Array<{ code?: string; parameter?: string; message?: string[] }> }
}

export const mergeErrorPayload = ({
  response,
  errors,
}: {
  response: ErrorPayloadShape
  errors: ErrorPayloadShape
}) => ({
  ...errorPayload,
  message: 'API Errors',
  payload: {
    ...errors.payload,
    errors: [
      ...(errors.payload.errors ?? []),
      ...(response.payload.errors ?? [
        {
          code: 'API_FAILURE',
          error: '',
          message: ['Problem '],
        },
      ]),
    ],
  },
})

export const paletteErrorResponse = (response: Record<string, unknown> = {}): Record<string, unknown> => {
  if (!debugMode) {
    const { payload } = response as { payload?: { errors?: unknown } }
    const errors = payload?.errors
    return {
      ...errorPayload,
      payload: {
        ...(errors ? { errors } : {}),
      },
    }
  }
  Logger.error('Failing API:', { ...response })
  return {
    ...errorPayload,
    ...response,
    __debug_mode__: true,
  }
}

export const getPaletteErrors = (apiResponse: { payload: { errors?: unknown } }): unknown => {
  const { errors } = apiResponse.payload
  return errors
}

export const getPaletteErrorCodes = (
  apiResponse: { payload: { errors?: Array<{ code?: string }> } }
): string[] => {
  const { errors } = apiResponse.payload
  return (errors ?? []).reduce<string[]>((results, { code }) => {
    if (code) results.push(code)
    return results
  }, [])
}

export const parsePaletteErrors = (
  errors: Array<{ parameter?: string; message?: string | string[] }> | null | undefined
): Record<string, string | string[]> => {
  return (errors ?? []).reduce<Record<string, string | string[]>>(
    (results, { parameter, message }) => {
      if (parameter != null) {
        results[parameter] = message ?? ''
      }
      return results
    },
    {}
  )
}

export const parsePaletteErrorsForClient = (
  errors: Array<{ message?: string | string[]; parameter?: string }> | null | undefined
): string[] => {
  if (!errors || !Array.isArray(errors)) {
    return []
  }
  return errors.reduce<string[]>((results, { message, parameter }) => {
    Logger.debug({ message })
    const msgs = Array.isArray(message) ? message : message != null ? [message] : []
    return [...results, ...msgs]
  }, [])
}

export const invalidSessionResponse = {
  payload: {},
  loginRequired: true,
  success: false,
}

export const invalidCaptchaResponse = {
  payload: {},
  captchaFailure: true,
  success: false,
  messages: ['Please try again later or contact us for support.'],
}

export const jsonOptions = {
  credentials: 'include' as const,
  headers: {
    'Content-Type': 'application/json',
  },
}

export const getOptions = { method: 'GET', credentials: 'include' as const }
export const postOptions = { ...jsonOptions, method: 'POST' }
export const putOptions = { ...jsonOptions, method: 'PUT' }
export const deleteOptions = { ...jsonOptions, method: 'DELETE' }

interface ForwardRequestParams {
  req: import('express').Request
  options: RequestLibOptions
}

interface ParsedResponse {
  success: boolean
  payload: Record<string, unknown>
  error?: unknown
  message?: string
}

const HOP_BY_HOP = new Set([
  'host',
  'connection',
  'keep-alive',
  'transfer-encoding',
  'te',
  'trailer',
  'upgrade',
  'proxy-authorization',
  'proxy-authenticate',
])

function buildForwardHeaders(req: import('express').Request): Headers {
  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers)) {
    if (value !== undefined && !HOP_BY_HOP.has(key.toLowerCase())) {
      const v = Array.isArray(value) ? value.join(', ') : value
      headers.set(key, v)
    }
  }
  return headers
}

export const forwardRequestPromise = async ({
  req,
  options,
}: ForwardRequestParams): Promise<false | ParsedResponse> => {
  try {
    if (!req || !options?.url) {
      Logger.error('missing params for forwardRequestPromise')
      return false
    }
    const method = (options.method ?? req.method ?? 'GET').toUpperCase()
    const headers = buildForwardHeaders(req)
    if (options.headers && typeof options.headers === 'object') {
      for (const [key, value] of Object.entries(options.headers)) {
        if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : String(value))
      }
    }
    const body = method !== 'GET' && method !== 'HEAD' ? req : undefined
    const response = await fetch(options.url, { method, headers, body: body as BodyInit | undefined })
    const bodyText = await response.text()
    try {
      const payload = (bodyText ? JSON.parse(bodyText) : {}) as Record<string, unknown>
      return {
        success: response.status < 400,
        payload,
      }
    } catch (error) {
      Logger.error('forwardRequestPromise => parseResponse', { error, body: bodyText })
      return { success: false, payload: {}, error }
    }
  } catch (error) {
    Logger.error('forwardRequestPromise', { error })
    return { success: false, payload: {}, message: 'unable to forward request' }
  }
}

interface SendRequestParams {
  req: import('express').Request
  options: RequestLibOptions
}

export const sendRequest = async ({
  req,
  options,
}: SendRequestParams): Promise<{ status: number; payload: unknown }> => {
  if (!req || !options?.url) {
    Logger.error('missing params for sendRequest')
    throw new Error('missing params for sendRequest')
  }
  const method = (options.method ?? req.method ?? 'GET').toUpperCase()
  const headers = buildForwardHeaders(req)
  if (options.headers && typeof options.headers === 'object') {
    for (const [key, value] of Object.entries(options.headers)) {
      if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : String(value))
    }
  }
  const body = method !== 'GET' && method !== 'HEAD' ? req : undefined
  const response = await fetch(options.url, { method, headers, body: body as BodyInit | undefined })
  const bodyText = await response.text()
  let payload: unknown
  try {
    payload = bodyText ? JSON.parse(bodyText) : {}
  } catch {
    payload = { body: bodyText }
  }
  return { status: response.status, payload }
}

interface FetchResponse {
  headers: { get: (name: string) => string | null }
  json: () => Promise<unknown>
  text: () => Promise<string>
}

export async function parseJSON(
  response: FetchResponse,
  api?: string,
  defaultResponse?: Record<string, unknown>
): Promise<Record<string, unknown>> {
  try {
    const contentType = response.headers.get('content-type')
    if (contentType?.includes('application/json')) {
      const json = await response.json()
      return json as Record<string, unknown>
    }
    const text = await response.text()
    return { body: text || '' }
  } catch (error) {
    const err = error as Error & { name?: string; message?: string; type?: string }
    Logger.error(`ParseJSON ( via Middleware ) Error ${api ?? 'API:Unknown'}`, {
      error,
      name: err.name,
      message: err.message,
      type: err.type,
    })
    return (
      defaultResponse ?? {
        ...errorPayload,
        status: 'invalidJSON',
        message: err.message ?? 'invalid json response body',
      }
    )
  }
}

import type { Request, Response, NextFunction } from 'express'

export const setNoCacheHeaders = (
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  res.set('Cache-Control', 'private, no-cache, no-store, must-revalidate')
  res.set('Expires', '-1')
  res.set('Pragma', 'no-cache')
  next()
}

export function sortObjectByKeys<T extends Record<string, unknown>>(
  obj: T
): T {
  const orderedObject = {} as T
  Object.keys(obj)
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))
    .forEach((key) => {
      orderedObject[key as keyof T] = obj[key as keyof T]
    })
  return orderedObject
}

export function sortObjectByValues<T extends Record<string, unknown>>(
  obj: T
): T {
  const orderedObject = {} as T
  Object.keys(obj)
    .sort((a, b) =>
      String(obj[a]) > String(obj[b]) ? 1 : -1
    )
    .forEach((key) => {
      orderedObject[key as keyof T] = obj[key as keyof T]
    })
  return orderedObject
}

export const objectToQueryString = (
  obj: Record<string, string | undefined> = {},
  preserveKeys = false
): string =>
  Object.keys(obj)
    .map((key) =>
      obj[key] || preserveKeys ? `${key}=${encodeURIComponent(obj[key] ?? '')}` : ''
    )
    .filter(Boolean)
    .join('&')
