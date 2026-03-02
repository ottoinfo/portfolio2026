import type { TransformFunction } from 'logform'
import Winston from 'winston'
import Transport from 'winston-transport'
import util from 'util'

const { format } = Winston
const { combine, timestamp } = format

const COLOR_DICTIONARY = {
  Reset: '\x1b[0m',
  Bright: '\x1b[1m',
  Dim: '\x1b[2m',
  Underscore: '\x1b[4m',
  Blink: '\x1b[5m',
  Reverse: '\x1b[7m',
  Hidden: '\x1b[8m',
  FgBlack: '\x1b[30m',
  FgRed: '\x1b[31m',
  FgGreen: '\x1b[32m',
  FgYellow: '\x1b[33m',
  FgBlue: '\x1b[34m',
  FgMagenta: '\x1b[35m',
  FgCyan: '\x1b[36m',
  FgWhite: '\x1b[37m',
  BgBlack: '\x1b[40m',
  BgRed: '\x1b[41m',
  BgGreen: '\x1b[42m',
  BgYellow: '\x1b[43m',
  BgBlue: '\x1b[44m',
  BgMagenta: '\x1b[45m',
  BgCyan: '\x1b[46m',
  BgWhite: '\x1b[47m',
} as const

const COLORS: Record<string, string> = {
  silly: COLOR_DICTIONARY.FgMagenta,
  info: COLOR_DICTIONARY.FgCyan,
  error: COLOR_DICTIONARY.FgRed,
  warn: COLOR_DICTIONARY.FgYellow,
  verbose: COLOR_DICTIONARY.BgYellow,
  debug: COLOR_DICTIONARY.FgMagenta,
}

const jsonCleanUP = (_key: string, value: unknown): unknown => {
  if (value instanceof Error) {
    const error: Record<string, unknown> = {}
    Object.getOwnPropertyNames(value).forEach((propName) => {
      error[propName] = (value as unknown as Record<string, unknown>)[propName]
    })
    return error
  }
  return value
}

interface LogInfo {
  message: unknown[]
  stack?: string
  timestamp?: string
  level?: string
  [x: symbol]: unknown
}

const transformData = (info: LogInfo): LogInfo => {
  const logInfo = info
  const args = [logInfo.message, ...((logInfo[Symbol.for('splat')] as unknown[] | undefined) ?? [])] as unknown[]
  logInfo.message = args
  const msg = args
    .map((arg) => {
      if (typeof arg === 'object' && arg !== null && !Array.isArray(arg)) {
        return JSON.stringify(arg, jsonCleanUP as (key: string, value: unknown) => unknown, 2)
      }
      return String(arg)
    })
    .join(' ')

  logInfo[Symbol.for('message')] =
    `${String(logInfo[Symbol.for('level')] ?? 'info')}: ${msg}${
      logInfo.stack ? ' ' + logInfo.stack : ''
    }`

  return logInfo
}

export default class DeveloperTransport extends Transport {
  constructor(options?: Transport.TransportStreamOptions) {
    super({
      format: combine(
        { transform: transformData as unknown as TransformFunction },
        timestamp({
          format: 'MM/DD/YYYY HH:mm:ss',
        }),
        format.splat(),
        format.simple()
      ),
      ...options,
    })
  }

  log(
    info: LogInfo & { timestamp?: string; level?: string },
    callback: (() => void) | undefined
  ): void {
    setImmediate(() => {
      this.emit('logged', info)
    })
    const { timestamp: ts, level, message } = info

    const messageTypes = (message as unknown[]).reduce<string[]>(
      (types, item) => [...types, typeof item],
      []
    )

    const isArray =
      messageTypes.filter((item) => item !== 'object').length === message.length

    if (isArray) {
      console.log(
        `\n${COLOR_DICTIONARY.Underscore}${COLOR_DICTIONARY.BgMagenta}${ts ?? ''}${COLOR_DICTIONARY.Reset} | ${COLORS[level ?? 'info'] ?? ''}Logger.${level ?? 'info'}${COLOR_DICTIONARY.Reset}`,
        `\n${(message as unknown[]).join(' ')}`,
        `\n${COLOR_DICTIONARY.Reset}`
      )
    } else {
      const messageFormated = messageTypes.reduce<string[]>(
        (result, type, position) => {
          const messageItem = (message as unknown[])[position]
          if (type !== 'object') {
            return [...result, `${messageItem}`]
          }
          const isArr = Array.isArray(messageItem)
          const formattedMessageItem = util.inspect(messageItem, {
            showHidden: !isArr,
            colors: true,
            compact: true,
            depth: Infinity,
          })
          return [
            ...result,
            `${position === 0 ? '' : '\n'}${formattedMessageItem}${
              position === messageTypes.length - 1 ? '' : '\n'
            }`,
          ]
        },
        []
      )

      console.log(
        `\n${COLOR_DICTIONARY.Underscore}${COLOR_DICTIONARY.BgMagenta}${ts ?? ''}${COLOR_DICTIONARY.Reset} | ${COLORS[level ?? 'info'] ?? ''}Logger.${level ?? 'info'}${COLOR_DICTIONARY.Reset}`,
        `\n${messageFormated.join(' ')}`,
        `\n${COLOR_DICTIONARY.Reset}`
      )
    }

    callback?.()
  }
}
