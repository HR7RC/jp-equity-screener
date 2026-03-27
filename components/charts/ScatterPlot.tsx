"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ScreeningResult } from "@/lib/types";
import { zoneColors } from "@/lib/colors";

interface ScatterPlotProps {
  data: ScreeningResult[];
  selectedTicker: string | null;
  onSelect: (ticker: string | null) => void;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ScreeningResult }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const stock = payload[0].payload;

  return (
    <div className="bg-[#1a1a2e] text-white px-4 py-3 rounded-lg shadow-xl border border-gray-700 text-sm">
      <div className="font-bold mb-1">
        {stock.ticker} {stock.name}
      </div>
      <div className="text-gray-400 text-xs mb-2">{stock.sector}</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs">
        <span className="text-gray-400">FCF Yield</span>
        <span className="text-right">{stock.fcfYield.toFixed(1)}%</span>
        <span className="text-gray-400">ROIC</span>
        <span className="text-right">{stock.roic.toFixed(1)}%</span>
        <span className="text-gray-400">時価総額</span>
        <span className="text-right">
          {stock.marketCap.toLocaleString()}億円
        </span>
      </div>
      <div
        className="mt-2 text-xs font-medium text-center py-1 rounded"
        style={{
          color: zoneColors[stock.technicalZone],
          backgroundColor: `${zoneColors[stock.technicalZone]}20`,
        }}
      >
        {stock.technicalZone === "entry"
          ? "Entry Zone"
          : stock.technicalZone === "neutral"
            ? "Neutral"
            : "Overheated"}
      </div>
    </div>
  );
}

function getBubbleSize(marketCap: number): number {
  if (marketCap >= 100000) return 28;
  if (marketCap >= 50000) return 22;
  if (marketCap >= 10000) return 16;
  if (marketCap >= 5000) return 12;
  return 8;
}

export function ScatterPlot({
  data,
  selectedTicker,
  onSelect,
}: ScatterPlotProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-[#1a1a2e]">
            FCF Yield &times; ROIC
          </h2>
          <p className="text-sm text-gray-500">
            バブルサイズ = 時価総額 / 色 = テクニカルゾーン
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#0f9b58]" />
            <span className="text-gray-600">Entry</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#6b7280]" />
            <span className="text-gray-600">Neutral</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#dc2626]" />
            <span className="text-gray-600">Overheated</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart margin={{ top: 10, right: 30, bottom: 10, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            dataKey="fcfYield"
            name="FCF Yield"
            unit="%"
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={{ stroke: "#d1d5db" }}
            label={{
              value: "FCF Yield (%)",
              position: "insideBottom",
              offset: -5,
              style: { fontSize: 12, fill: "#4b5563" },
            }}
          />
          <YAxis
            type="number"
            dataKey="roic"
            name="ROIC"
            unit="%"
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={{ stroke: "#d1d5db" }}
            label={{
              value: "ROIC (%)",
              angle: -90,
              position: "insideLeft",
              offset: 10,
              style: { fontSize: 12, fill: "#4b5563" },
            }}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ strokeDasharray: "3 3" }}
          />
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          <Scatter data={data} onClick={(entry: any) => onSelect(entry?.payload?.ticker ?? null)}>
            {data.map((entry) => (
              <Cell
                key={entry.ticker}
                fill={zoneColors[entry.technicalZone]}
                fillOpacity={
                  selectedTicker === null || selectedTicker === entry.ticker
                    ? 0.85
                    : 0.25
                }
                stroke={
                  selectedTicker === entry.ticker
                    ? "#1a1a2e"
                    : zoneColors[entry.technicalZone]
                }
                strokeWidth={selectedTicker === entry.ticker ? 3 : 1}
                r={getBubbleSize(entry.marketCap)}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
