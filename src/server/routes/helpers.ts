import type { Request, Response } from 'express'
import { Logger } from '../helpers'

/**
 * Builds a query string from an object.
 * Used for redirects to reassemble the QUERY object.
 */
export function queryString(query: Record<string, string> = {}): string {
  const queries = Object.entries(query).map(
    ([key, value]) => `${key}=${value}`
  )
  if (queries.length === 0) {
    return ''
  }
  return `?${queries.join('&')}`
}

export interface ErrorPageData {
  name?: string
  message?: string
  text?: string
  statusCode?: number
  reason?: string
  error?: Error
  [key: string]: unknown
}

export interface ErrorPageOptions {
  req: Request
  res: Response
  data: ErrorPageData
}

/**
 * Renders the Next.js error page.
 * Use when a route has insufficient/bad data and should show an error page
 * instead of the normal page (custom namespace, not Next.js default /_error).
 */
export async function errorPage({
  req,
  res,
  data,
}: ErrorPageOptions): Promise<Response | void> {
  try {
    const nextApp = req.app.get('nextApp') as {
      render: (
        req: Request,
        res: Response,
        path: string,
        query: Record<string, unknown>
      ) => void
    }
    return nextApp.render(req, res, '/error', {
      page: {
        name: data.name ?? 'error (SSR)',
        params: {
          ...req.params,
          ...req.query,
        },
        data,
      },
    })
  } catch (err) {
    Logger.error(
      'Can NOT render SSR Error Page ( server/routes/helpers.ts )',
      { error: err }
    )
    return res.sendStatus(500)
  }
}
