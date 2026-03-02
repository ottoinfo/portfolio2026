import type { Request } from 'express'

interface SlackField {
  title: string
  value: string
  short: boolean
}

export function getSlackFields(req: Request): SlackField[] | Record<string, never> {
  try {
    const { customerId, requestId } = req as Request & {
      customerId?: string
      requestId?: string
    }
    const referer = req.get('Referrer') ?? 'Unknown ( direct api call )'
    const userAgent = req.get('User-Agent')
    const path = req.path ?? 'Unknown'
    const botTraffic = (req as Request & { isBotTraffic?: boolean }).isBotTraffic
      ? 'Bot'
      : 'User'
    return [
      {
        title: 'User Agent',
        value: userAgent ?? '',
        short: true,
      },
      {
        title: 'User Info',
        value: `${botTraffic} - ${customerId ?? ''}`,
        short: true,
      },
      {
        title: 'URL Path',
        value: path,
        short: true,
      },
      {
        title: 'Request ID',
        value: requestId ?? '',
        short: true,
      },
      referer
        ? {
            title: 'Http-Referrer',
            value: referer,
            short: true,
          }
        : null,
    ].filter(Boolean) as SlackField[]
  } catch (error) {
    console.error({ error })
    return {}
  }
}
