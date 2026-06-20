// app/news/page.tsx
"use client";

import React, { useState } from 'react';

interface NewsItem {
  id: string;
  timestamp: string;
  category: 'MARKETS' | 'CORPORATE' | 'INFRASTRUCTURE' | 'GLOBAL';
  title: string;
  source: string;
  summary: string;
  impact: 'HIGH' | 'MEDIUM' | 'STABLE';
}

const NEWS_FEED_DATA: NewsItem[] = [
  {
    id: "NWS-2026-001",
    timestamp: "2026-06-20 • 18:30 SAST",
    category: "MARKETS",
    title: "GOLD ($XAUUSD$) CONSOLIDATES LOWER AS MACRO DOLLAR HAWKISHNESS INTENSIFIES",
    source: "MCH FINANCIAL DESK",
    summary: "Spot gold faces persistent pressure, trading down into the $4,120 – $4,150 range. A highly hawkish Federal Reserve stance has pushed the US Dollar index to multi-month highs, driving a consecutive weekly correction across primary bullion assets.",
    impact: "HIGH"
  },
  {
    id: "NWS-2026-002",
    timestamp: "2026-06-20 • 15:45 SAST",
    category: "CORPORATE",
    title: "JSE VALUATION BREACHES CORNERSTONE BENCHMARKS AS CANAL+ COMPLETES DUAL-LISTING INGESTION",
    source: "JSE REGULATORY FILINGS",
    summary: "The Johannesburg Stock Exchange total market capitalization scales upward following French media powerhouse Canal+ finalizing its MultiChoice Group structural acquisition. The combined network spans over 23 million regional subscribers.",
    impact: "HIGH"
  },
  {
    id: "NWS-2026-003",
    timestamp: "2026-06-19 • 11:15 SAST",
    category: "INFRASTRUCTURE",
    title: "UTILITY GRID STABILITY CONSTRAINTS: JHB UTILITY UTTERS EXTENSION AMID ASBESTOS COUPLING FABRICATION DELAYS",
    source: "REGIONAL MUNICIPAL OPERATIONS",
    summary: "Johannesburg Water engineering teams mobilize custom structural couplings to patch 16 consecutive arterial pipe bursts across northern sectors (Dainfern, Douglasdale). Concurrently, bulk power supply negotiations between Eskom and local networks move into a critical 30-day public window.",
    impact: "MEDIUM"
  },
  {
    id: "NWS-2026-004",
    timestamp: "2026-06-18 • 09:00 SAST",
    category: "CORPORATE",
    title: "COMMERCIAL EXPANSION: GROUND BROKEN ON R650M GRANDWEST MALL INVESTMENT COMPLEX",
    source: "MCH PROPERTIES TRACKER",
    summary: "Sun International alongside joint development partners have officially commenced excavation frameworks for the R650 million development node. Advanced commercial anchoring has already cleared 70% of spatial allocation ahead of schedule.",
    impact: "STABLE"
  }
];

export default function NewsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filteredNews = selectedFilter === 'ALL' 
    ? NEWS_FEED_DATA 
    : NEWS_FEED_DATA.filter(item => item.category === selectedFilter);

  const filterCategories = ['ALL', 'MARKETS', 'CORPORATE', 'INFRASTRUCTURE'];

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-200 pt-32 pb-24 px-6 font-mono selection:bg-gold-premium selection:text-neutral-950">
      <div className="max-w-5xl mx-auto">
        
        {/* Page System Header */}
        <div className="border-b border-neutral-900 pb-8 mb-12">
          <div className="flex items-center space-x-2 text-xs text-gold-premium mb-2 tracking-widest uppercase">
            <span className="h-1.5 w-1.5 bg-gold-premium animate-pulse rounded-full" />
            <span>REAL-TIME DATA VECTOR</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-100 uppercase">
            INTELLIGENCE FEED
          </h1>
          <p className="text-xs text-neutral-500 mt-2 max-w-xl uppercase tracking-wider leading-relaxed">
            Macro trends, financial market flow, structural assets updates, and corporate logistics monitored continuously.
          </p>
        </div>

        {/* Filter Systems Interface */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-neutral-900/40 pb-6">
          {filterCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedFilter(category)}
              className={`px-4 py-1.5 text-[10px] uppercase tracking-widest font-bold transition-all border ${
                selectedFilter === category
                  ? "bg-neutral-100 text-neutral-950 border-neutral-100"
                  : "bg-transparent text-neutral-500 border-neutral-900 hover:border-neutral-700 hover:text-neutral-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Feed Core Grid */}
        <div className="flex flex-col gap-8">
          {filteredNews.length > 0 ? (
            filteredNews.map((item) => (
              <article 
                key={item.id} 
                className="group relative border border-neutral-900 bg-neutral-950 p-6 transition-all hover:bg-neutral-900/20 hover:border-neutral-800"
              >
                {/* Meta Matrix Layer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900 pb-3 mb-4 text-[10px] text-neutral-500 tracking-wider">
                  <div className="flex items-center gap-3">
                    <span className="text-neutral-400 font-bold text-gold-premium tracking-widest">
                      [{item.category}]
                    </span>
                    <span>{item.timestamp}</span>
                    <span>ID: {item.id}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="opacity-50">VECTOR POTENCY:</span>
                    <span className={`font-bold tracking-widest ${
                      item.impact === 'HIGH' ? 'text-red-500' : item.impact === 'MEDIUM' ? 'text-amber-500' : 'text-emerald-500'
                    }`}>
                      {item.impact}
                    </span>
                  </div>
                </div>

                {/* Article Copy Elements */}
                <h2 className="text-base md:text-lg font-bold text-neutral-100 group-hover:text-gold-premium transition-colors tracking-wide leading-snug mb-3 uppercase">
                  {item.title}
                </h2>
                
                <p className="text-xs text-neutral-400 leading-relaxed max-w-4xl tracking-wide font-sans mb-4">
                  {item.summary}
                </p>

                {/* Foot Signature */}
                <div className="text-[9px] text-neutral-600 tracking-widest uppercase">
                  SOURCE ARCHIVE // {item.source}
                </div>
              </article>
            ))
          ) : (
            <div className="border border-dashed border-neutral-900 p-12 text-center text-xs text-neutral-600 uppercase tracking-widest">
              No vectors found matching selected parameters.
            </div>
          )}
        </div>

      </div>
    </main>
  );
}