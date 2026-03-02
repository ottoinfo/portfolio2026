import Winston from 'winston'
import KibanaTransport from './KibanaTransport'
import DeveloperTransport from './DeveloperTransport'

const { createLogger, format, transports } = Winston
const { combine, colorize, prettyPrint, printf, timestamp } = format
const {
  APP_ENV,
  LOGGER_TRANSPORT,
  LOGGER_ENDPOINT,
  LOGGER_PORT,
  NODE_ENV,
} = process.env
const local = APP_ENV === 'local'

const envLogLevel: Record<string, string> = {
  develop: 'silly',
  qa: 'debug',
  production: 'info',
}

function jsonFriendlyErrorReplacer(value: unknown): unknown {
  if (value instanceof Error) {
    return {
      ...value,
      name: value.name,
      message: value.message,
      stack: value.stack,
    }
  }
  return value
}

const stringifyObjects = (data: Record<string, unknown>): Record<string, unknown> => {
  Object.keys(data).forEach((key) => {
    const value = data[key]
    if (typeof value === 'object' && value !== null) {
      if (value instanceof Error) {
        data[key] = jsonFriendlyErrorReplacer(value)
      } else {
        data[key] = JSON.stringify(value)
      }
    }
  })
  return data
}

const k8sFormat = printf((data: Record<string, unknown>) =>
  JSON.stringify(stringifyObjects({ ...data }))
)

const ignoreItems = format((data: Record<string, unknown> = {}) => {
  if (data.module) {
    return false
  }
  return data as Winston.Logform.TransformableInfo
})

const formatter = local
  ? combine(
      ignoreItems(),
      timestamp({
        format: 'MM/DD/YYYY HH:mm:ss',
      }),
      colorize(),
      prettyPrint()
    )
  : combine(
      ignoreItems(),
      timestamp({
        format: 'MM/DD/YYYY HH:mm:ss',
      }),
      k8sFormat
    )

const options = {
  console: {
    handleExceptions: true,
    json: true,
    colorize: true,
    prettyPrint: false,
    format: formatter,
  },
  file: {
    filename: '/var/log/console.log',
    formatter,
  },
  level: (envLogLevel[APP_ENV ?? ''] ?? 'debug') as string,
  colors: {
    error: 'red',
    warn: 'yellow',
    info: 'cyan',
    debug: 'green',
  },
}

const ConsoleTransport =
  LOGGER_TRANSPORT === 'dev' ? DeveloperTransport : transports.Console

const loggingTransports: Winston.transport[] = [
  new ConsoleTransport(options.console),
  new transports.File(options.file),
]

if (LOGGER_ENDPOINT && LOGGER_PORT) {
  loggingTransports.push(
    new KibanaTransport({
      host: LOGGER_ENDPOINT,
      port: Number(LOGGER_PORT),
    })
  )
}

const Logger = createLogger({
  defaultMeta: {
    appEnv: APP_ENV,
    nodeEnv: NODE_ENV,
    service: 'easel ( NODE-JS )',
    type: 'log',
  },
  exitOnError: false,
  level: options.level,
  transports: loggingTransports,
})

// Morgan-compatible stream (Winston.Logger.stream is typed as a method; we override with a write stream)
type MorganStream = { write(message: string, encoding?: string): void }
;(Logger as unknown as { stream: MorganStream }).stream = {
  write(message: string, _encoding?: string): void {
    if (local) {
      Logger.info(message)
    }
  },
}

export default Logger as Winston.Logger & { stream: MorganStream }
