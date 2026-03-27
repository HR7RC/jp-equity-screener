"use client";

import { Database, Filter, CalendarDays } from "lucide-react";
import { ScreeningMeta } from "@/lib/types";

interface SummaryBarProps {
  meta: ScreeningMeta;
  filteredCount: number;
}

export function SummaryBar({ meta, filteredCount }: SummaryBarProps) {
  return (
    <div className="bg-[#16213e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-gray-400" />
            <span className="text-gray-400">対象:</span>
            <span className="font-mono font-semibold">
              {meta.totalUniverse.toLocaleString()}社
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#0f9b58]" />
            <span className="text-gray-400">通過:</span>
            <span className="font-mono font-semibold text-[#0f9b58]">
              {filteredCount}社
            </span>
            {filteredCount !== meta.passedCount && (
              <span className="text-gray-500">/ {meta.passedCount}社</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-gray-400" />
            <span className="text-gray-400">更新:</span>
            <span className="font-mono font-semibold">
              {meta.lastUpdated.replace(/-/g, "/")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
