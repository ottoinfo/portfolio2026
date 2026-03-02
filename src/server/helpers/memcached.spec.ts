import { describe, it, expect, afterEach, vi } from 'vitest'
import { MemcachedManager } from './memcached'

vi.mock('memjs')
vi.mock('./index')
vi.mock('./logger')

afterEach(() => {
  vi.clearAllMocks()
  vi.restoreAllMocks()
})

describe('MemcachedManager.get', () => {
  it('returns value', async () => {
    const memjsClient = {
      get: vi.fn().mockResolvedValue({
        value: Buffer.from('testvalue', 'utf8'),
      }),
    }
    const logger = { log: vi.fn() }

    const result = await new MemcachedManager(memjsClient, logger).get('testkey')

    expect(memjsClient.get).toHaveBeenCalledWith('testkey')
    expect(result).toStrictEqual('testvalue')
    expect(logger.log).not.toHaveBeenCalled()
  })

  it('logs error and returns null', async () => {
    const memjsClient = {
      get: vi.fn().mockImplementation(() => {
        throw new Error('test error')
      }),
    }
    const logger = { log: vi.fn() }

    const result = await new MemcachedManager(memjsClient, logger).get('testkey')

    expect(memjsClient.get).toHaveBeenCalledWith('testkey')
    expect(result).toStrictEqual(null)
    expect(logger.log).toHaveBeenCalledWith('Error: test error')
  })

  it('returns null if not found', async () => {
    const memjsClient = {
      get: vi.fn().mockResolvedValue({ value: null }),
    }
    const logger = { log: vi.fn() }

    const result = await new MemcachedManager(memjsClient, logger).get('testkey')

    expect(memjsClient.get).toHaveBeenCalledWith('testkey')
    expect(result).toStrictEqual(null)
    expect(logger.log).not.toHaveBeenCalled()
  })
})

describe('MemcachedManager.delete', () => {
  it('deletes', async () => {
    const memjsClient = { delete: vi.fn().mockResolvedValue(undefined) }
    const logger = { log: vi.fn() }

    await new MemcachedManager(memjsClient, logger).delete('testkey')

    expect(memjsClient.delete).toHaveBeenCalledWith('testkey')
    expect(logger.log).not.toHaveBeenCalled()
  })

  it('logs error', async () => {
    const memjsClient = {
      delete: vi.fn().mockImplementation(() => {
        throw new Error('test error')
      }),
    }
    const logger = { log: vi.fn() }

    await new MemcachedManager(memjsClient, logger).delete('testkey')

    expect(memjsClient.delete).toHaveBeenCalledWith('testkey')
    expect(logger.log).toHaveBeenCalledWith('Error: test error')
  })
})
