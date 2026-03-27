"use client";

import { BarChart3, ExternalLink } from "lucide-react";

export function Header() {
  return (
    <header className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-[#e94560]" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                JP Equity Screener
              </h1>
              <p className="text-sm text-gray-400">
                多因子スクリーニング・ダッシュボード
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/HR7_CMA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1"
            >
              @HR7_CMA
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://note.com/hr7_cma"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#e94560] hover:bg-[#d63851] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
            >
              note
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
