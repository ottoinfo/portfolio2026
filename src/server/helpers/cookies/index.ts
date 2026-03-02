/* eslint-disable @typescript-eslint/no-require-imports */
const { ISO2_GEO_ZONES } = require('../../../lib/constants/iso2GeoZones')
const { DOMAIN, MAX_AGE, USER_PREFERENCES_COOKIE } = require('../../../lib/cookies/constants')
const LOCALE = require('../../apis/palette/endpoints/locale/Singleton')
const { createStoreLocaleFromCountryCode } = require('../../../lib/storeLocale/helpers')
const { defaultCurrencyRate, iso2CountryOverrideMap } = require('../../../lib/i18')

import type { Request, Response } from 'express'

const REQUIRED_FIELDS = [
  'country',
  'countryCode',
  'currency',
  'destinationZone',
  'language',
  'measurementUnit',
  'storeLocale',
  'userRole',
]

interface UserPreferencesData {
  country?: string
  countryCode?: string
  currency?: string
  destinationZone?: string
  language?: string
  measurementUnit?: string
  storeLocale?: string
  userRole?: string
  isAuthenticated?: boolean
  currentCountryCode?: string
  confirmed?: boolean
  [key: string]: unknown
}

interface ReqWithSession extends Request {
  akamaiCountryCode?: string
  isAuthenticated?: boolean
  session?: {
    userCurrency?: string
    userCountryCode?: string
    measurementUnit?: string
    userRole?: string
  }
  storeLocale?: string
  storeLocaleCountryCode?: string
}

const getCurrencyExchangeRateByCountryCode = (
  data: Record<string, { countryCode?: string }>,
  countryCode: string
): { countryCode?: string; currencyCode?: string } => {
  let localeCurrencyRate = defaultCurrencyRate as { countryCode?: string; currencyCode?: string }
  Object.values(data).forEach((value) => {
    if (value.countryCode === countryCode) {
      localeCurrencyRate = value as { countryCode?: string; currencyCode?: string }
    }
  })
  return localeCurrencyRate
}

export const countryCurrencyCodeStrategy = async (
  req: ReqWithSession,
  countryCode: string | undefined
): Promise<Record<string, unknown>> => {
  if (!countryCode) {
    return {}
  }
  const overrideCountryCode = (iso2CountryOverrideMap as Record<string, string>)[countryCode]
    ? (iso2CountryOverrideMap as Record<string, string>)[countryCode]
    : countryCode
  const locale = await LOCALE.getLocale(req)
  const localeCurrency = getCurrencyExchangeRateByCountryCode(
    locale.currencies,
    overrideCountryCode
  )
  return localeCurrency
}

const checkIfHasUserPreferencesMissingFields = (
  userPreferencesData: UserPreferencesData
): boolean => {
  const userPreferencesKeys = Object.keys(userPreferencesData)
  const missingField = REQUIRED_FIELDS.find(
    (key) => !userPreferencesKeys.includes(key) || !userPreferencesData[key]
  )
  return !!missingField
}

const getResponseCookies = (res: Response): string[] => {
  const setCookieResponse = res.get('Set-Cookie')
  let responseCookies: string[] = []
  if (Array.isArray(setCookieResponse)) {
    responseCookies = setCookieResponse
  } else if (setCookieResponse) {
    responseCookies = [setCookieResponse]
  }
  return responseCookies
}

export const removeExistingResponseCookie = (
  res: Response,
  name: string
): void => {
  const cookies = getResponseCookies(res)
  const uniqueCookies = cookies.filter((cookie) => {
    if (typeof cookie === 'string' || !cookie) {
      return false
    }
    const [cookieNameValue] = cookie.split(';')
    const [cookieName] = cookieNameValue.split('=')
    return cookieName !== name
  })
  res.setHeader('Set-Cookie', uniqueCookies)
}

export const removeDuplicateResponseCookies = (res: Response): void => {
  const cookies = getResponseCookies(res)
  const uniqueCookies = cookies.filter((_cookie) => {
    if (typeof _cookie === 'string' || !_cookie) {
      return false
    }
    const [cookieNameValue] = _cookie.split(';')
    const [cookieName] = cookieNameValue.split('=')
    return cookieName !== undefined
  })
  console.log({ uniqueCookies })
}

const removeAllExistingResponseCookie = (res: Response): void => {
  res.setHeader('Set-Cookie', [])
}

const parseResponseCookies = (res: Response): Record<string, string> => {
  const cookies = getResponseCookies(res)
  return cookies.reduce<Record<string, string>>((results, cookie) => {
    if (cookie) {
      const [cookieNameValue] = cookie.split(';')
      const [name, value] = cookieNameValue.split('=')
      if (name && value) {
        results[name] = decodeURIComponent(value)
      }
    }
    return results
  }, {})
}

export const getCookieRequest = ({
  req,
  name,
}: {
  req: Request & { cookies?: Record<string, string> }
  name: string
}): string => {
  if (req?.cookies?.[name]) {
    return req.cookies[name]
  }
  return ''
}

export const getCookieResponse = ({
  res,
  name,
}: {
  res: Response
  name: string
}): string => {
  if (res) {
    const responseCookies = parseResponseCookies(res)
    if (responseCookies[name]) {
      return responseCookies[name]
    }
  }
  return ''
}

export const getCookie = ({
  req,
  res,
  name,
}: {
  req: Request & { cookies?: Record<string, string> }
  res: Response
  name: string
}): string => {
  const cookieRequest = getCookieRequest({ req, name })
  const cookieResponse = getCookieResponse({ res, name })
  return cookieRequest || cookieResponse || ''
}

interface SetCookieParams {
  req: Request
  res: Response
  name: string
  value: string | (() => string)
  expiration?: number
}

export const setCookie = (params: SetCookieParams): string => {
  const secondsPerDay = 60 * 60 * 24
  const defaultExpiration = 31
  const { req, res, name, value, expiration } = params
  const maxAge = (expiration ?? defaultExpiration) * secondsPerDay * 1000
  const cookieValue = typeof value === 'function' ? value() : value || ''
  if (req && res) {
    res.cookie(name, cookieValue, {
      domain: '.saatchiart.com',
      maxAge,
      sameSite: 'lax',
      secure: true,
    })
  }
  return cookieValue
}

export const getCleanUserPreferencesData = async (
  userPreferencesData: UserPreferencesData,
  req: ReqWithSession
): Promise<UserPreferencesData> => {
  try {
    let cleanUserPreferencesData = { ...userPreferencesData }
    const {
      akamaiCountryCode,
      isAuthenticated,
      session = {},
      storeLocale,
      storeLocaleCountryCode,
    } = req
    const hasMissingFields =
      checkIfHasUserPreferencesMissingFields(cleanUserPreferencesData)
    const storeLocaleChange =
      cleanUserPreferencesData.storeLocale !== storeLocale
    const hasAuthChanged =
      cleanUserPreferencesData.isAuthenticated !== isAuthenticated
    const hasAkamaiCountryCodeChanged =
      cleanUserPreferencesData.currentCountryCode !== akamaiCountryCode

    if (
      hasMissingFields ||
      storeLocaleChange ||
      hasAuthChanged ||
      hasAkamaiCountryCodeChanged
    ) {
      const {
        userCurrency: sessionCurrency,
        userCountryCode: sessionCountry,
        measurementUnit: sessionMeasurementUnit,
        userRole: sessionUserRole,
      } = session
      const { confirmed: userConfirmed } = cleanUserPreferencesData
      const localeData = await LOCALE.getLocale()
      const { countries: localeCountries, currencies: localeCurrencies } =
        localeData
      const measurementUnit =
        !userConfirmed && storeLocaleCountryCode === 'US'
          ? 'in'
          : sessionMeasurementUnit ?? 'in'
      const currencyData = await countryCurrencyCodeStrategy(
        req,
        storeLocaleCountryCode
      )
      const { currencyCode: currencyCodeData } = currencyData as {
        currencyCode?: string
      }
      const currencyCode = currencyCodeData ?? ''
      const destinationZone =
        (ISO2_GEO_ZONES as Record<string, string>)[
          sessionCountry ?? storeLocaleCountryCode ?? ''
        ] ?? ''
      const preferenceData: UserPreferencesData = {
        countryCode: storeLocaleCountryCode,
        currency: currencyCode,
        language: 'english',
        ...cleanUserPreferencesData,
        ...(!userConfirmed
          ? {
              countryCode: storeLocaleCountryCode,
              currency: currencyCode,
            }
          : {}),
        currentCountryCode: akamaiCountryCode ?? storeLocaleCountryCode,
        destinationZone,
        storeLocale: storeLocale ?? '',
        isAuthenticated: !!isAuthenticated,
        userRole: sessionUserRole,
        measurementUnit,
        ...(isAuthenticated
          ? {
              confirmed: true,
              countryCode: sessionCountry ?? storeLocaleCountryCode,
              currency: sessionCurrency ?? currencyCode,
              storeLocale: createStoreLocaleFromCountryCode(
                sessionCountry ?? storeLocaleCountryCode ?? ''
              ),
            }
          : {}),
      }
      cleanUserPreferencesData = preferenceData
    }
    cleanUserPreferencesData.country =
      cleanUserPreferencesData.countryCode
    return cleanUserPreferencesData
  } catch (err) {
    console.log('getCleanUserPreferencesData', { err })
    return userPreferencesData
  }
}

export const setUserPreferencesCookie = async (
  req: ReqWithSession,
  res: Response
): Promise<void> => {
  const userPreferencesCookie = getCookie({
    req,
    res,
    name: USER_PREFERENCES_COOKIE,
  })
  const userPreferencesData = userPreferencesCookie
    ? (JSON.parse(userPreferencesCookie) as UserPreferencesData)
    : false
  const cleanCookieData = await getCleanUserPreferencesData(
    userPreferencesData || {},
    req
  )
  setCookie({
    req,
    res,
    name: USER_PREFERENCES_COOKIE,
    value: JSON.stringify(cleanCookieData),
    expiration: MAX_AGE,
  })
}
