"use client";

import React from 'react';
import { SPECIALIZED_TRACKS } from '@/components/omaladnumData';

export default function Portfolio() {
  return (
    <main className="max-w-7xl mx-auto pt-40 pb-20 px-6">
      {/* Section Header */}
      <section className="pb-12 border-b border-neutral-900/60">
        <p className="text-gold-premium text-xs font-mono uppercase tracking-[0.2em] mb-2">
          Portfolio Management Desk // Quantitative Division
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold uppercase tracking-tighter text-platinum max-w-3xl">
          Asset Mix Allocation &amp; Operational Tracks
        </h1>
      </section>

      {/* Specialty Segment Render Blocks */}
      <section className="py-16 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="font-mono">
          <h2 className="text-xs uppercase font-bold tracking-widest text-gold-premium">
            03 // Specialized Tracks
          </h2>
          <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider">
            Operational Asset Management
          </p>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIALIZED_TRACKS.map((track) => (
            <div key={track.code} className="p-6 bg-neutral-950/40 border border-neutral-900 rounded-lg flex flex-col justify-between hover:border-neutral-800 transition-colors">
              <div>
                <span className="font-mono text-[10px] text-neutral-600 block mb-2">{"// "}{track.code}</span>
                <h4 className="text-sm font-medium uppercase tracking-tight text-platinum mb-1">{track.title}</h4>
              </div>
              <p className="text-xs text-neutral-400 font-sans border-t border-neutral-900 pt-4 mt-4">{track.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}