"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-obsidian border-t border-neutral-900/80 px-6 py-12 mt-20 font-mono text-xs text-neutral-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-neutral-900/60 pb-12">
        {/* Left Grid: Corporate Identification */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-platinum">
            <span className="h-1.5 w-1.5 bg-gold-premium" />
            <span className="font-bold uppercase tracking-widest text-[11px]">OMALADNUM (PTY) LTD</span>
          </div>
          <p className="text-[11px] leading-relaxed max-w-xs font-sans text-neutral-400">
            A wholly-owned infrastructure division of Mundalamo Corporate Holdings. Operating absolute asset control loops across African logistical nodes.
          </p>
        </div>

        {/* Center Grid: Structural Matrix Links */}
        <div className="space-y-2">
          <span className="text-[10px] text-neutral-600 uppercase tracking-widest block font-bold mb-1">
            SPATIAL NAVIGATION
          </span>
          <div className="flex flex-col space-y-1">
            <Link href="/" className="hover:text-platinum transition-colors uppercase tracking-wider text-[11px]">➔ Overview Matrix</Link>
            <Link href="/portfolio" className="hover:text-platinum transition-colors uppercase tracking-wider text-[11px]">➔ Asset Portfolio</Link>
            <Link href="/synergy" className="hover:text-platinum transition-colors uppercase tracking-wider text-[11px]">➔ MCH Synergy Grid</Link>
          </div>
        </div>

        {/* Right Grid: Compliance Framework */}
        <div className="space-y-1 text-[11px]">
          <span className="text-[10px] text-neutral-600 uppercase tracking-widest block font-bold mb-2">
            REGULATORY PROTOCOLS
          </span>
          <p className="text-neutral-400 font-sans">Corporate Governance Layer: King IV Aligned</p>
          <p className="text-neutral-400 font-sans">Model Assignment: Absolute Title Retention // ABIL</p>
          <p className="text-neutral-400 font-sans">HQ Matrix Location: Johannesburg, ZA</p>
        </div>
      </div>

      {/* Bottom Legal Baseline */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[10px] uppercase tracking-wider">
        <p>© {currentYear} Omaladnum (Pty) Ltd. All Rights Reserved.</p>
        <p className="text-neutral-600">Secure Link Layer // Verified Production Build</p>
      </div>
    </footer>
  );
}