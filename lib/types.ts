export interface ScreeningResult {
  ticker: string;
  name: string;
  sector: string;
  market: "プライム" | "スタンダード" | "グロース";
  marketCap: number;

  fcfYield: number;
  roic: number;
  assetGrowth: number;
  ebitdaGrowth: number;
  qualityScore: number;

  priceVs50MA: number;
  priceVs200MA: number;
  technicalZone: "entry" | "neutral" | "overheated";

  screeningDate: string;
  noteArticleUrl?: string;
  hasDetailedAnalysis: boolean;
}

export interface ScreeningMeta {
  lastUpdated: string;
  totalUniverse: number;
  passedCount: number;
  criteria: {
    fcfYieldMin: number;
    roicMin: number;
    qualityScoreMin: number;
    technicalFilter: string;
  };
  methodology: string;
}

export interface SectorSummary {
  sector: string;
  count: number;
  avgFcfYield: number;
  avgRoic: number;
}

export interface FilterState {
  sectors: string[];
  markets: string[];
  technicalZones: string[];
  fcfYieldRange: [number, number];
  roicRange: [number, number];
}
