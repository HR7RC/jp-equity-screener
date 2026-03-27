"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { SummaryBar } from "@/components/layout/SummaryBar";
import { Footer } from "@/components/layout/Footer";
import { ScatterPlot } from "@/components/charts/ScatterPlot";
import { StockCard } from "@/components/cards/StockCard";
import { FilterSidebar } from "@/components/filters/FilterSidebar";
import { filterStocks, getUniqueSectors, getUniqueMarkets, defaultFilterState } from "@/lib/filters";
import { FilterState, ScreeningResult, ScreeningMeta } from "@/lib/types";

import screeningResults from "@/data/screening-results.json";
import screeningMeta from "@/data/screening-meta.json";

const stocks = screeningResults as ScreeningResult[];
const meta = screeningMeta as ScreeningMeta;

export default function Home() {
  const [filters, setFilters] = useState<FilterState>(defaultFilterState);
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);

  const filteredStocks = useMemo(
    () => filterStocks(stocks, filters),
    [filters]
  );

  const availableSectors = useMemo(() => getUniqueSectors(stocks), []);
  const availableMarkets = useMemo(() => getUniqueMarkets(stocks), []);

  return (
    <div className="flex flex-col min-h-screen font-[family-name:var(--font-noto-sans-jp)]">
      <Header />
      <SummaryBar meta={meta} filteredCount={filteredStocks.length} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        {/* Scatter Plot */}
        <div className="mb-6">
          <ScatterPlot
            data={filteredStocks}
            selectedTicker={selectedTicker}
            onSelect={setSelectedTicker}
          />
        </div>

        {/* Filter + Cards */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter Sidebar */}
          <div className="w-full lg:w-64 shrink-0">
            <div className="lg:sticky lg:top-4">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                availableSectors={availableSectors}
                availableMarkets={availableMarkets}
              />
            </div>
          </div>

          {/* Stock Cards Grid */}
          <div className="flex-1">
            {filteredStocks.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-lg font-semibold mb-1">
                  該当する銘柄がありません
                </p>
                <p className="text-sm">フィルター条件を変更してください</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredStocks.map((stock) => (
                  <StockCard
                    key={stock.ticker}
                    stock={stock}
                    isHighlighted={selectedTicker === stock.ticker}
                    onSelect={setSelectedTicker}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
