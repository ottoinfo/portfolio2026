import { createClient, type RedisClientType } from 'redis'
import Logger from './logger'

const { APP_ENV, REDIS_LOG } = process.env

class Client {
  client: RedisClientType

  constructor(client: RedisClientType) {
    this.client = client
    this.client.on('error', (err: Error) => {
      Logger.error('Redis Client Error', err)
    })
    this.client.on('connect', () => {
      this.#log('Connected to Redis:', this.client.isOpen)
    })
    this.client.connect()
  }

  get #isAvailable(): boolean {
    return this.client.isOpen
  }

  get = async (key: string): Promise<unknown | null> => {
    if (this.#isAvailable) {
      try {
        const result = await this.client.get(key)
        if (result) {
          return JSON.parse(result) as unknown
        }
        return null
      } catch (err) {
        Logger.error({ err })
      }
    }
    return null
  }

  set = async (
    key: string,
    value: unknown,
    expires?: number
  ): Promise<string | null> => {
    if (this.#isAvailable) {
      try {
        if (expires) {
          const result = await this.client.setEx(
            key,
            expires,
            JSON.stringify(value)
          )
          return result ?? null
        }
        const result = await this.client.set(key, JSON.stringify(value))
        return result ?? null
      } catch (err) {
        Logger.error({ err })
      }
    }
    return null
  }

  #log = (...args: unknown[]): void => {
    if (APP_ENV !== 'production' && REDIS_LOG) {
      Logger.info(...args)
    }
  }
}

interface SocketOptions {
  host?: string
  port?: string | number
  reconnectStrategy?: (retries: number) => number | Error
  tls?: boolean
}

export const getConfigSetup = (): {
  username: string | null
  password?: string
  socket: SocketOptions
  database?: string
} => {
  const { REDIS_SCHEME, REDIS_HOST, REDIS_PASSWORD, REDIS_PORT, REDIS_DB } =
    process.env
  const RETRIES_MAX = 5

  const socketOptions: SocketOptions = {
    reconnectStrategy: (retries: number) => {
      if (retries > RETRIES_MAX) {
        Logger.error(
          'Too many attempts to reconnect. Redis connection was terminated'
        )
        return new Error('Too many retries.')
      }
      return retries * 500
    },
  }

  if (process.env.APP_ENV === 'local') {
    return {
      username: null,
      password: REDIS_PASSWORD ?? '',
      socket: {
        ...socketOptions,
        host: REDIS_HOST,
        port: `${REDIS_PORT}`,
      },
    }
  }
  return {
    username: null,
    password: REDIS_PASSWORD,
    database: REDIS_DB,
    socket: {
      ...socketOptions,
      host: REDIS_HOST,
      port: REDIS_PORT,
      tls: true,
    },
  }
}

const config = getConfigSetup()
const REDIS_CLIENT = new Client(createClient(config) as RedisClientType)

export default REDIS_CLIENT
