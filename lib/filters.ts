import { ScreeningResult, FilterState } from "./types";

export const defaultFilterState: FilterState = {
  sectors: [],
  markets: [],
  technicalZones: [],
  fcfYieldRange: [0, 30],
  roicRange: [0, 40],
};

export function filterStocks(
  stocks: ScreeningResult[],
  filters: FilterState
): ScreeningResult[] {
  return stocks.filter((stock) => {
    if (
      filters.sectors.length > 0 &&
      !filters.sectors.includes(stock.sector)
    ) {
      return false;
    }

    if (
      filters.markets.length > 0 &&
      !filters.markets.includes(stock.market)
    ) {
      return false;
    }

    if (
      filters.technicalZones.length > 0 &&
      !filters.technicalZones.includes(stock.technicalZone)
    ) {
      return false;
    }

    if (
      stock.fcfYield < filters.fcfYieldRange[0] ||
      stock.fcfYield > filters.fcfYieldRange[1]
    ) {
      return false;
    }

    if (
      stock.roic < filters.roicRange[0] ||
      stock.roic > filters.roicRange[1]
    ) {
      return false;
    }

    return true;
  });
}

export function getUniqueSectors(stocks: ScreeningResult[]): string[] {
  return [...new Set(stocks.map((s) => s.sector))].sort();
}

export function getUniqueMarkets(stocks: ScreeningResult[]): string[] {
  return [...new Set(stocks.map((s) => s.market))].sort();
}
