import Transport from 'winston-transport'
import net from 'net'
import os from 'os'

interface KibanaTransportOptions {
  applicationName?: string
  appName?: string
  host?: string
  port?: number
  silent?: boolean
  trailingLineFeed?: boolean
  trailingLineFeedChar?: string
  level?: string
  [key: string]: unknown
}

interface LogQueueItem {
  message: string
  callback: () => void
}

export default class KibanaTransport extends Transport {
  config: { host?: string; port?: number }
  hostName: string
  silent: boolean
  name: string
  logQueue: LogQueueItem[]
  connectionState: string
  socket: net.Socket | null
  retries: number
  trailingLineFeed?: boolean
  trailingLineFeedChar: string

  constructor(options: KibanaTransportOptions = {}) {
    const defaults = {
      applicationName: process.title,
      pid: process.pid,
      silent: false,
      maxConnectRetries: 4,
      timeoutConnectRetries: 100,
      label: process.title,
      trailingLineFeed: false,
      trailingLineFeedChar: os.EOL,
      level: 'info',
    }

    const opts = { ...defaults, ...options }
    opts.applicationName =
      opts.applicationName ?? opts.appName ?? process.title

    super(opts)

    const { host, port } = opts
    this.config = { host, port }
    this.hostName = os.hostname()
    this.silent = opts.silent ?? false
    const optsRecord = opts as Record<string, unknown>
    Object.keys(optsRecord).forEach((key) => {
      ;(this as Record<string, unknown>)[key] = optsRecord[key]
    })

    this.name = 'logstashTransport'
    this.logQueue = []
    this.connectionState = 'NOT CONNECTED'
    this.socket = null
    this.retries = -1
    this.trailingLineFeedChar = (opts.trailingLineFeedChar as string) ?? os.EOL

    this.connect()
  }

  connect(): void {
    if (this.connectionState !== 'CONNECTED') {
      const { host, port } = this.config
      if (!host) {
        return
      }

      this.socket = new net.Socket()
      this.socket.connect({ host, port: port ?? 0 }, () => {
        this.socket?.setKeepAlive(true, 60 * 1000)
        this.connectionState = 'CONNECTED'
        this.announce()
      })

      this.socket.on('error', () => {
        this.connectionState = 'NOT CONNECTED'
        if (this.socket) {
          this.socket.destroy()
        }
        this.socket = null
        this.emit('close')
      })

      this.socket.on('timeout', () => {
        if (this.socket?.readyState !== 'open') {
          this.socket?.destroy()
        }
      })

      this.socket.on('connect', () => {
        this.connectionState = 'CONNECTED'
        this.retries = 0
        this.flush()
      })

      this.socket.on('close', () => {
        this.connectionState = 'NOT CONNECTED'
        setTimeout(() => this.connect(), 100)
      })
    } else {
      this.flush()
    }
  }

  deliver(message: string, callback?: () => void): void {
    if (this.trailingLineFeed) {
      message = message.replace(/\s+$/, '') + this.trailingLineFeedChar
    }
    const cb = callback ?? (() => {})
    this.socket?.write(message, cb)
  }

  log(info: Record<string, unknown>, callback: (err?: Error | null, val?: boolean) => void): void {
    if (this.silent) {
      callback(null, true)
      return
    }

    const message = info.message as string | undefined
    if (message) {
      const { hostName } = this
      const {
        appEnv,
        nodeEnv,
        timestamp,
        type,
        level,
        message: msg,
        ...rest
      } = info as Record<string, unknown>
      const date = new Date()
      let data: Record<string, unknown> = {
        '@timestamp': timestamp ?? date,
        '@version': 1,
        env: {
          app: appEnv,
          node: nodeEnv,
          release: process.env.EASEL_RELEASE ?? 'unknown',
        },
        host: hostName,
        index: 'tcp-easel',
        level,
        message: msg,
        type,
        ...rest,
      }

      const dataStr = JSON.stringify(data)

      this.logQueue.push({
        message: dataStr,
        callback: () => {
          this.emit('logged', info)
          callback()
        },
      })

      this.connect()
    }
  }

  close(): void {
    if (this.connectionState === 'CONNECTED' && this.socket) {
      this.connectionState = 'TERMINATING'
      this.socket.end()
      this.socket.destroy()
      this.socket = null
      this.connectionState = 'NOT CONNECTED'
    }
  }

  flush(): void {
    while (this.logQueue.length > 0) {
      const elem = this.logQueue.shift()
      if (elem) {
        this.deliver(elem.message, elem.callback)
      }
    }
  }

  announce(): void {
    this.flush()
    if (this.connectionState === 'TERMINATING') {
      this.close()
    } else {
      this.connectionState = 'CONNECTED'
    }
  }

  getQueueLength(): number {
    return this.logQueue.length
  }
}
