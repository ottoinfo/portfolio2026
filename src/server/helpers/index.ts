import type { Request, Response } from 'express'
import Logger from './logger'
import Slack from './slackNotifications'
import { getSlackFields } from './slackHeaders'

const { SITE_URL } = process.env

export function dateToPST(): number {
  const date = new Date()
  const utcTime = date.getTime() + date.getTimezoneOffset() * 60000
  return Math.floor(utcTime / 1000)
}

export function saRedirect(
  req: Request & { storeLocale?: string },
  res: Response,
  url: string,
  code?: number
): Response | void {
  const { storeLocale } = req
  const urlStoreLocale = storeLocale === 'en-us' ? '' : `/${storeLocale}`
  const result = new URL(url || '', SITE_URL || 'https://www.saatchiart.com')
  const { origin, pathname, search } = result
  const updatedPath = pathname.replace(/\/en-[A-Za-z]{2}/, '')
  const redirectURL = `${origin}${urlStoreLocale}${updatedPath}${search || ''}`
  if (code) {
    return res.redirect(code, redirectURL)
  }
  return res.redirect(redirectURL)
}

export function objectToQueryString(
  obj: Record<string, string | string[] | undefined>
): string {
  return Object.keys(obj)
    .map((key) => {
      const val = obj[key]
      if (Array.isArray(val)) {
        return val.map((item) => `${key}=${encodeURIComponent(item)}`).join('&')
      }
      if (val !== '' && val !== undefined) {
        return `${key}=${encodeURIComponent(val) || ''}`
      }
      return null
    })
    .filter(Boolean)
    .join('&')
}

export { getSlackFields, Logger, Slack }
