"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import { ScreeningResult } from "@/lib/types";
import { zoneColors, zoneLabels } from "@/lib/colors";

interface StockCardProps {
  stock: ScreeningResult;
  isHighlighted: boolean;
  onSelect: (ticker: string | null) => void;
}

function BarIndicator({
  label,
  value,
  max,
  unit,
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
}) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-500 w-24 shrink-0">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#1a1a2e] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-mono font-semibold text-[#1a1a2e] w-16 text-right">
        {value.toFixed(1)}
        {unit}
      </span>
    </div>
  );
}

export function StockCard({ stock, isHighlighted, onSelect }: StockCardProps) {
  const [expanded, setExpanded] = useState(false);
  const zoneColor = zoneColors[stock.technicalZone];

  return (
    <div
      className={`bg-white rounded-xl border-2 transition-all duration-200 cursor-pointer ${
        isHighlighted
          ? "border-[#1a1a2e] shadow-lg scale-[1.02]"
          : "border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300"
      }`}
      onClick={() => onSelect(isHighlighted ? null : stock.ticker)}
    >
      {/* Header */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-[#1a1a2e]">
                {stock.ticker}
              </span>
              <span className="font-bold text-[#1a1a2e]">{stock.name}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                {stock.sector}
              </span>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                {stock.market}
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {stock.marketCap.toLocaleString()}億円
              </span>
            </div>
          </div>
          <div
            className="px-2 py-1 rounded-md text-xs font-bold"
            style={{
              color: zoneColor,
              backgroundColor: `${zoneColor}15`,
              border: `1px solid ${zoneColor}40`,
            }}
          >
            {zoneLabels[stock.technicalZone]}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="text-center bg-gray-50 rounded-lg p-2">
            <div className="text-xs text-gray-500">FCF Yield</div>
            <div className="text-lg font-mono font-bold text-[#1a1a2e]">
              {stock.fcfYield.toFixed(1)}
              <span className="text-xs">%</span>
            </div>
          </div>
          <div className="text-center bg-gray-50 rounded-lg p-2">
            <div className="text-xs text-gray-500">ROIC</div>
            <div className="text-lg font-mono font-bold text-[#1a1a2e]">
              {stock.roic.toFixed(1)}
              <span className="text-xs">%</span>
            </div>
          </div>
        </div>

        {/* Expand Toggle */}
        <button
          className="flex items-center justify-center w-full mt-3 text-xs text-gray-400 hover:text-gray-600 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
        >
          {expanded ? (
            <>
              閉じる <ChevronUp className="h-3 w-3 ml-1" />
            </>
          ) : (
            <>
              詳細を見る <ChevronDown className="h-3 w-3 ml-1" />
            </>
          )}
        </button>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="border-t border-gray-100 px-4 py-3 space-y-2">
          <BarIndicator
            label="FCF Yield"
            value={stock.fcfYield}
            max={20}
            unit="%"
          />
          <BarIndicator
            label="ROIC"
            value={stock.roic}
            max={25}
            unit="%"
          />
          <BarIndicator
            label="資産成長率"
            value={stock.assetGrowth}
            max={15}
            unit="%"
          />
          <BarIndicator
            label="EBITDA成長"
            value={stock.ebitdaGrowth}
            max={30}
            unit="%"
          />
          <BarIndicator
            label="質スコア"
            value={stock.qualityScore}
            max={100}
            unit=""
          />

          {/* Technical Info */}
          <div className="bg-gray-50 rounded-lg p-3 mt-3">
            <div className="flex items-center gap-1 text-xs font-semibold text-gray-600 mb-2">
              <TrendingUp className="h-3 w-3" />
              テクニカル
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-gray-500">株価/50MA: </span>
                <span className="font-semibold">
                  {stock.priceVs50MA.toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="text-gray-500">株価/200MA: </span>
                <span className="font-semibold">
                  {stock.priceVs200MA.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Note CTA */}
          {stock.hasDetailedAnalysis && stock.noteArticleUrl ? (
            <a
              href={stock.noteArticleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#e94560] hover:bg-[#d63851] text-white text-sm font-medium py-2.5 rounded-lg transition-colors mt-2"
              onClick={(e) => e.stopPropagation()}
            >
              noteで詳細分析を読む
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <div className="text-center text-xs text-gray-400 py-2 mt-2 bg-gray-50 rounded-lg">
              詳細分析は準備中です
            </div>
          )}
        </div>
      )}
    </div>
  );
}
