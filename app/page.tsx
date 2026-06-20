// app/page.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { OMALADNUM_IDENTITY, ASSET_SECTORS, REAL_ESTATE_LISTINGS } from '@/components/omaladnumData';

export default function Home() {
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'buy' | 'rent'>('all');

  // 1. First, apply the transactional intent filter (all, buy, or rent)
  const sortedAssets = transactionFilter === 'all' 
    ? REAL_ESTATE_LISTINGS 
    : REAL_ESTATE_LISTINGS.filter(p => p.intent === transactionFilter);

  // 2. Cap the home page presentation dynamically to exactly 5 showcase items
  const displayedAssets = sortedAssets.slice(0, 5);

  return (
    <main className="bg-[#F9FAFB] min-h-screen text-neutral-900 pt-40 pb-20 px-6 selection:bg-[#C5A059] selection:text-white">
      {/* Editorial Luxury Header Baseline */}
      <section className="max-w-7xl mx-auto pb-6 mb-12 border-b border-neutral-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-[#C5A059] font-bold">
          Spatial Infrastructure Engine // Global Brokerage Portal
        </span>
        <span className="text-[10px] font-mono uppercase text-neutral-400">
          Johannesburg, ZA // 2026 Build Context
        </span>
      </section>

      {/* Luminous Hero Section */}
      <section className="max-w-7xl mx-auto pb-20 border-b border-neutral-200">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-end">
          <div className="lg:col-span-2 space-y-6">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C5A059] bg-white border border-neutral-200 px-3 py-1 rounded shadow-sm">
              Corporate Portfolio Overview
            </span>
            <h1 className="text-4xl md:text-7xl font-light tracking-tight uppercase leading-none text-neutral-900 mt-4">
              In pursuit of <br />
              <span className="font-serif italic font-normal text-[#C5A059]">permanent assets</span>.
            </h1>
            <p className="text-neutral-500 font-sans tracking-tight text-lg max-w-2xl leading-relaxed">
              Omaladnum systematically controls physical real estate networks across Africa. Operating under a strict <span className="text-neutral-900 font-mono text-xs">{OMALADNUM_IDENTITY.framework}</span>, we transform raw land banks into high-specification infrastructure nodes. We orchestrate the absolute lifecycle of luxury assets—handling institutional development, private ownership sales, and strategic corporate leasing loops.
            </p>
          </div>
          
          {/* Transaction Controller Widget Panel */}
          <div className="bg-white border border-neutral-200 p-6 rounded-xl shadow-sm font-mono text-[11px] space-y-4 text-neutral-500">
            <div>
              <span className="text-neutral-400 block text-[10px] tracking-widest uppercase font-bold mb-1">TRANSACTIONAL MATRIX</span>
              <span className="text-neutral-900 font-bold block text-sm tracking-tight mb-2">FILTER ACTIVE LISTINGS</span>
              <p className="text-[11px] font-sans text-neutral-400 leading-relaxed mb-3">
                Toggle the controls below to browse our current inventory for sale, corporate rental, or development acquisition.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-1.5 text-center font-bold text-[9px]">
              <button 
                onClick={() => setTransactionFilter('all')} 
                className={`py-2.5 border transition-all rounded ${transactionFilter === 'all' ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-transparent text-neutral-500 border-neutral-200 hover:border-neutral-900'}`}
              >
                ALL ASSETS
              </button>
              <button 
                onClick={() => setTransactionFilter('buy')} 
                className={`py-2.5 border transition-all rounded ${transactionFilter === 'buy' ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-transparent text-neutral-500 border-neutral-200 hover:border-neutral-900'}`}
              >
                FOR SALE
              </button>
              <button 
                onClick={() => setTransactionFilter('rent')} 
                className={`py-2.5 border transition-all rounded ${transactionFilter === 'rent' ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-transparent text-neutral-500 border-neutral-200 hover:border-neutral-900'}`}
              >
                TO LEASE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curation Showcase Product Grid */}
      <section className="py-20 border-b border-neutral-200">
        <div className="flex justify-between items-end mb-8 pb-4 border-b border-neutral-200/60">
          <h2 className="font-mono text-xs uppercase font-bold tracking-widest text-[#C5A059]">
            01 // Signature Global Placements
          </h2>
          <span className="font-mono text-[10px] text-neutral-400 uppercase">
            Showing {displayedAssets.length} of {sortedAssets.length} Selected Collections
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayedAssets.map((asset) => (
            <div key={asset.id} className="group bg-white border border-neutral-200 overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div>
                {/* Media Container Window */}
                <div className="h-64 w-full bg-neutral-100 overflow-hidden relative">
                  <img 
                    src={asset.image} 
                    alt={asset.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <span className={`absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded shadow-sm text-white ${asset.intent === 'buy' ? 'bg-[#C5A059]' : 'bg-neutral-900'}`}>
                    FOR {asset.intent === 'buy' ? 'SALE' : 'LEASE'}
                  </span>
                </div>

                {/* Specification Context Block */}
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[10px] text-neutral-400 font-bold">{asset.id}</span>
                    <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">{asset.location}</span>
                  </div>
                  <h3 className="text-sm font-medium uppercase tracking-tight text-neutral-900 group-hover:text-[#C5A059] transition-colors line-clamp-1">
                    {asset.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-sans border-b border-neutral-200 pb-3 line-clamp-2 min-h-[2.5rem]">
                    {asset.specs}
                  </p>
                </div>
              </div>

              {/* Action Footer Always Pinned */}
              <div className="px-6 pb-6 pt-2 flex justify-between items-center">
                <span className="font-mono text-xs font-bold tracking-tight text-neutral-900">
                  {asset.price}
                </span>
                <Link 
                  href={`/properties?id=${asset.id}`}
                  className="text-[11px] font-mono text-neutral-400 group-hover:text-neutral-900 transition-colors"
                >
                  View Blueprint ➔
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Global Marketplace Router Hub Panel */}
        <div className="mt-12 bg-white border border-neutral-200 p-6 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs">
          <div className="space-y-1">
            <h4 className="text-neutral-900 uppercase font-bold tracking-wider flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#C5A059] rounded-full" />
              Expanded Brokerage Database Engine
            </h4>
            <p className="text-neutral-400 text-[11px] font-sans">
              Access real-time inventory filtering parameters mapped across commercial nodes, developments pipelines, and industrial sectors.
            </p>
          </div>
          <Link 
            href="/properties" 
            className="bg-neutral-900 hover:bg-[#C5A059] text-white px-5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all shadow-sm"
          >
            Launch Deep Marketplace ➔
          </Link>
        </div>
      </section>

      {/* Core Asset Segments Mapping Layer */}
      <section className="py-20 grid grid-cols-1 lg:grid-cols-4 gap-8 border-b border-neutral-200">
        <div className="font-mono">
          <h2 className="text-xs uppercase font-bold tracking-widest text-[#C5A059]">
            02 // Capital Allocation Sectors
          </h2>
          <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">
            Primary Revenue Drivers
          </p>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ASSET_SECTORS.map((sector) => (
            <div key={sector.code} className="p-6 bg-white border border-neutral-200 rounded-xl shadow-sm hover:border-[#C5A059]/30 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-neutral-400 tracking-widest block mb-2">{sector.code}</span>
                <h3 className="text-base font-medium uppercase tracking-tight text-neutral-900 mb-1">{sector.title}</h3>
                <span className="font-mono text-[9px] text-[#C5A059] uppercase tracking-widest block mb-4">{sector.metric}</span>
                <p className="text-xs text-neutral-500 font-sans leading-relaxed border-t border-neutral-100 pt-3">{sector.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Transformation Directive Block */}
      <section className="py-20 grid grid-cols-1 lg:grid-cols-4 gap-8 border-b border-neutral-200">
        <div className="font-mono">
          <h2 className="text-xs uppercase font-bold tracking-widest text-[#C5A059]">
            03 // Social Impact Directive
          </h2>
          <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">
            Sovereign Integration Loop
          </p>
        </div>
        <div className="lg:col-span-3 bg-white border border-neutral-200 p-8 rounded-xl shadow-sm space-y-4">
          <h3 className="text-lg uppercase font-mono tracking-tight text-neutral-900">Managed Living Operations</h3>
          <p className="text-sm text-neutral-500 font-sans leading-relaxed">
            Omaladnum systematically allocates a dedicated percentage of its urban property portfolio for structured, highly managed human rehabilitation environments. Working alongside social welfare infrastructure channels, these centers provide stable, dignified housing for individuals transitioning out of structural homelessness. This framework offers direct pathways for continuous skill development and integration back into active enterprise networks—discreetly securing cleaner urban hubs, protecting neighboring group assets, and building a highly competent talent pipeline for our property maintenance divisions.
          </p>
        </div>
      </section>

      {/* Strategic Call to Action Target Vector */}
      <section className="py-20 text-center space-y-4">
        <h2 className="text-xl uppercase font-mono tracking-wider text-neutral-900">Review Spatial Models</h2>
        <p className="text-xs text-neutral-400 max-w-xl mx-auto font-sans">
          Analyze strategic asset allocation weights and view specialized tracks within our sandbox matrix workspace environment.
        </p>
        <div className="pt-4">
          <Link href="/portfolio" className="inline-block bg-neutral-900 text-white font-mono text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-lg hover:bg-[#C5A059] transition-colors shadow-sm">
            Access Asset Portfolio Matrix ➔
          </Link>
        </div>
      </section>
    </main>
  );
}