export function getListPriceByGeoZone(
  listPricesByGeoZone: Record<string, number>,
  destinationZone: string
): number | null {
  const listPrice = listPricesByGeoZone[destinationZone]
  return listPrice ?? null
}

export function getFreightAmountByGeoZone(
  freightAmountsByGeoZone: Record<string, number>,
  destinationZone: string
): number | null {
  const freightAmount = freightAmountsByGeoZone[destinationZone]
  return freightAmount ?? null
}

export function isPriceNotNil(
  value: Record<string, number> | undefined | null
): value is Record<string, number> {
  return value !== undefined && value !== null
}
