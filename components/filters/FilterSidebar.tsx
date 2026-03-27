"use client";

import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { FilterState } from "@/lib/types";
import { defaultFilterState } from "@/lib/filters";

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableSectors: string[];
  availableMarkets: string[];
}

function CheckboxGroup({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}) {
  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div>
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </div>
      <div className="space-y-1.5">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => toggle(option)}
              className="rounded border-gray-300 text-[#1a1a2e] focus:ring-[#1a1a2e] w-3.5 h-3.5"
            />
            <span className="text-sm text-gray-700 group-hover:text-[#1a1a2e]">
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function RangeInput({
  label,
  min,
  max,
  value,
  onChange,
  unit,
}: {
  label: string;
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  unit: string;
}) {
  return (
    <div>
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={min}
            max={max}
            step={0.5}
            value={value[0]}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              onChange([Math.min(v, value[1]), value[1]]);
            }}
            className="flex-1 h-1.5 accent-[#1a1a2e]"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={min}
            max={max}
            step={0.5}
            value={value[1]}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              onChange([value[0], Math.max(v, value[0])]);
            }}
            className="flex-1 h-1.5 accent-[#1a1a2e]"
          />
        </div>
        <div className="flex justify-between text-xs font-mono text-gray-500">
          <span>
            {value[0].toFixed(1)}
            {unit}
          </span>
          <span>
            {value[1].toFixed(1)}
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
}

export function FilterSidebar({
  filters,
  onFiltersChange,
  availableSectors,
  availableMarkets,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.sectors.length > 0 ||
    filters.markets.length > 0 ||
    filters.technicalZones.length > 0 ||
    filters.fcfYieldRange[0] !== defaultFilterState.fcfYieldRange[0] ||
    filters.fcfYieldRange[1] !== defaultFilterState.fcfYieldRange[1] ||
    filters.roicRange[0] !== defaultFilterState.roicRange[0] ||
    filters.roicRange[1] !== defaultFilterState.roicRange[1];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#1a1a2e]" />
          <span className="font-bold text-sm text-[#1a1a2e]">フィルター</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={() => onFiltersChange(defaultFilterState)}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#e94560] transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            リセット
          </button>
        )}
      </div>

      <div className="space-y-5">
        <CheckboxGroup
          label="セクター"
          options={availableSectors}
          selected={filters.sectors}
          onChange={(sectors) => onFiltersChange({ ...filters, sectors })}
        />

        <CheckboxGroup
          label="市場区分"
          options={availableMarkets}
          selected={filters.markets}
          onChange={(markets) => onFiltersChange({ ...filters, markets })}
        />

        <CheckboxGroup
          label="テクニカル"
          options={["entry", "neutral", "overheated"]}
          selected={filters.technicalZones}
          onChange={(technicalZones) =>
            onFiltersChange({ ...filters, technicalZones })
          }
        />

        <RangeInput
          label="FCF Yield"
          min={0}
          max={30}
          value={filters.fcfYieldRange}
          onChange={(fcfYieldRange) =>
            onFiltersChange({ ...filters, fcfYieldRange })
          }
          unit="%"
        />

        <RangeInput
          label="ROIC"
          min={0}
          max={40}
          value={filters.roicRange}
          onChange={(roicRange) => onFiltersChange({ ...filters, roicRange })}
          unit="%"
        />
      </div>
    </div>
  );
}
