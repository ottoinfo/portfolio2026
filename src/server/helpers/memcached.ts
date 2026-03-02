import memjs from 'memjs'
import os from 'os'
import { Slack, Logger } from './index'

export interface MemjsClient {
  get(key: string): Promise<{ value: Buffer | null }>
  delete(key: string): Promise<void>
}

interface LoggerLike {
  log: (message: string) => void
}

export class MemcachedManager {
  private memjsClient: MemjsClient
  private logger: LoggerLike

  constructor(memjsClient: MemjsClient, logger: LoggerLike) {
    console.debug('-----CONSTRUCTOR MEMCACHED MANAGER-----')
    this.memjsClient = memjsClient
    this.logger = logger
  }

  async get(key: string): Promise<string | null> {
    try {
      const result = await this.memjsClient.get(key)
      return result.value?.toString() ?? null
    } catch (error) {
      this.logger.log(
        error instanceof Error ? error.toString() : String(error)
      )
      return null
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await this.memjsClient.delete(key)
    } catch (error) {
      this.logger.log(
        error instanceof Error ? error.toString() : String(error)
      )
    }
  }
}

const loggerWrapper: LoggerLike = {
  log: (message: string) => {
    Slack.sendNotification({
      title: message,
      type: 'Memcached Notifications',
      fields: [
        {
          title: 'OS Hostname',
          value: os.hostname(),
          short: true,
        },
      ],
    })
    Logger.error(message)
  },
}

const memjsOptions = {
  logger: loggerWrapper,
  retries: 2,
  timeout: 3,
  conntimeout: 6,
}

const { MEMCACHED_URL } = process.env

const memcachedManagerInstance = new MemcachedManager(
  memjs.Client.create(MEMCACHED_URL ?? '', memjsOptions) as unknown as MemjsClient,
  memjsOptions.logger
)

export const memcachedGet = (key: string): Promise<string | null> =>
  memcachedManagerInstance.get(key)
export const memcachedDelete = (key: string): Promise<void> =>
  memcachedManagerInstance.delete(key)
