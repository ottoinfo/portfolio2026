import { describe, it, expect } from 'vitest'
import { getListPriceByGeoZone, getFreightAmountByGeoZone } from './geoPricing'

describe('getListPriceByGeoZone', () => {
  it('gets FR list price by geo zone', () => {
    expect(
      getListPriceByGeoZone(
        { US: 100, AU: 200, AP2I: 250, EU1C: 300 },
        'EU1C'
      )
    ).toEqual(300)
  })
  it('gets AU list price by geo zone', () => {
    expect(
      getListPriceByGeoZone(
        { US: 100, AU: 200, AP2I: 250, EU1C: 300 },
        'AP2I'
      )
    ).toEqual(250)
  })
  it('gets US list price by geo zone', () => {
    expect(
      getListPriceByGeoZone(
        { US: 100, AU: 200, AP2I: 250, EU1C: 300 },
        'US'
      )
    ).toEqual(100)
  })

  it('gets FR freight amount by geo zone', () => {
    expect(
      getFreightAmountByGeoZone(
        { US: 100, AU: 200, AP2I: 250, EU1C: 300 },
        'EU1C'
      )
    ).toEqual(300)
  })
  it('gets AU freight amount by geo zone', () => {
    expect(
      getFreightAmountByGeoZone(
        { US: 100, AU: 200, AP2I: 250, EU1C: 300 },
        'AP2I'
      )
    ).toEqual(250)
  })
  it('gets US freight amount by geo zone', () => {
    expect(
      getFreightAmountByGeoZone(
        { US: 100, AU: 200, AP2I: 250, EU1C: 300 },
        'US'
      )
    ).toEqual(100)
  })
})
