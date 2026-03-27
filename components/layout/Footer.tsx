"use client";

import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-gray-400 mt-auto">
      {/* Note CTA Banner */}
      <div className="bg-[#16213e] border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <p className="text-white font-semibold mb-2">
              有料メンバーシップで全銘柄の深掘り分析を配信中
            </p>
            <p className="text-sm text-gray-400 mb-4">
              有報ベースのDCF・マルチプル分析、経営戦略の定性評価、投資シナリオまで
            </p>
            <a
              href="https://note.com/hr7_cma"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#e94560] hover:bg-[#d63851] text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              noteで詳細を見る
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-xs text-gray-500 text-center leading-relaxed">
          当サイトは情報提供を目的としたものであり、特定の有価証券の売買を推奨するものではありません。
          投資判断はご自身の責任において行ってください。
          掲載データはスクリーニング時点のものであり、最新の情報と異なる場合があります。
        </p>
        <p className="text-xs text-gray-600 text-center mt-2">
          &copy; 2026 @HR7_CMA. Data: EDINET API + yfinance.
        </p>
      </div>
    </footer>
  );
}
