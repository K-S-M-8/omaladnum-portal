// components/Navbar.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { OMALADNUM_IDENTITY } from './omaladnumData';

export default function Navbar() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  // Safely close menus when moving out
  const handleMouseLeave = () => setActiveMenu(null);

  return (
    <nav 
      className="fixed top-0 left-0 w-full z-50 bg-obsidian/90 backdrop-blur-md border-b border-neutral-900/80 px-6 py-4 font-mono transition-all duration-300"
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        
        {/* Brand identity area */}
        <Link href="/" className="group cursor-pointer">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 bg-gold-premium animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-widest text-platinum group-hover:text-gold-premium transition-colors">
              OMALADNUM
            </span>
          </div>
          <p className="text-[9px] text-neutral-500 uppercase tracking-wider mt-0.5">
            {OMALADNUM_IDENTITY.registry} • {OMALADNUM_IDENTITY.hq}
          </p>
        </Link>

        {/* Global Nav Systems Grid */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
          
          {/* Home / Overview */}
          <Link 
            href="/" 
            className={`transition-colors uppercase tracking-wider ${pathname === "/" ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}
          >
            Overview
          </Link>

          {/* About Us Menu Option */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveMenu('about')}
          >
            <button className={`uppercase tracking-wider flex items-center gap-1 transition-colors ${pathname.startsWith('/about') || pathname === '/synergy' ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}>
              About Us <span className="text-[8px] opacity-60">▼</span>
            </button>
            
            {activeMenu === 'about' && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-neutral-950 border border-neutral-800 p-2 rounded shadow-2xl flex flex-col gap-1 z-50 animate-fadeIn">
                <Link href="/about" className="p-2 rounded text-neutral-400 hover:bg-neutral-900 hover:text-gold-premium text-[11px] transition-all">
                  ➔ COMPANY PROFILE
                </Link>
                <Link href="/synergy" className="p-2 rounded text-neutral-400 hover:bg-neutral-900 hover:text-gold-premium text-[11px] transition-all">
                  ➔ MCH SYNERGY GRID
                </Link>
              </div>
            )}
          </div>

          {/* Properties Dropdown Layer */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveMenu('properties')}
          >
            <Link 
              href="/properties"
              className={`uppercase tracking-wider flex items-center gap-1 transition-colors ${pathname.startsWith('/properties') ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}
            >
              Properties <span className="text-[8px] opacity-60">▼</span>
            </Link>

            {activeMenu === 'properties' && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-neutral-950 border border-neutral-800 p-3 rounded shadow-2xl grid grid-cols-1 gap-2 z-50">
                <div className="border-b border-neutral-800 pb-2 mb-1 flex justify-between">
                  <Link href="/properties?intent=buy" className="text-gold-premium font-bold hover:underline text-[11px]">BUY ASSETS</Link>
                  <Link href="/properties?intent=rent" className="text-platinum font-bold hover:underline text-[11px]">RENT LEASES</Link>
                </div>
                <Link href="/properties?sector=residential" className="text-neutral-400 hover:text-platinum text-[11px] flex items-center gap-1">➔ Residential Sector</Link>
                <Link href="/properties?sector=commercial" className="text-neutral-400 hover:text-platinum text-[11px] flex items-center gap-1">➔ Commercial Nodes</Link>
                <Link href="/properties?sector=industrial" className="text-neutral-400 hover:text-platinum text-[11px] flex items-center gap-1">➔ Industrial Assets</Link>
                <Link href="/properties?sector=land" className="text-neutral-400 hover:text-platinum text-[11px] flex items-center gap-1">➔ Strategic Land Banks</Link>
                <Link href="/properties?sector=development" className="text-neutral-400 hover:text-platinum text-[11px] flex items-center gap-1">➔ New Developments</Link>
              </div>
            )}
          </div>

          {/* Developments & Projects Vector */}
          <div 
            className="relative"
            onMouseEnter={() => setActiveMenu('projects')}
          >
            <button className={`uppercase tracking-wider flex items-center gap-1 transition-colors ${pathname === '/projects' ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}>
              Developments <span className="text-[8px] opacity-60">▼</span>
            </button>
            
            {activeMenu === 'projects' && (
              <div className="absolute top-full left-0 mt-2 w-60 bg-neutral-950 border border-neutral-800 p-2 rounded shadow-2xl flex flex-col gap-1 z-50">
                <Link href="/properties?sector=development" className="p-2 rounded text-neutral-400 hover:bg-neutral-900 hover:text-gold-premium text-[11px]">
                  ➔ NEW DEVELOPMENTS
                </Link>
                <Link href="/projects" className="p-2 rounded text-neutral-400 hover:bg-neutral-900 hover:text-platinum text-[11px]">
                  ➔ ARCHIVED &amp; PAST PROJECTS
                </Link>
              </div>
            )}
          </div>

          {/* Asset Portfolio */}
          <Link 
            href="/portfolio" 
            className={`transition-colors uppercase tracking-wider ${pathname === "/portfolio" ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}
          >
            Asset Portfolio
          </Link>

          {/* Careers */}
          <Link 
            href="/careers" 
            className={`transition-colors uppercase tracking-wider ${pathname === "/careers" ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}
          >
            Careers
          </Link>

          {/* News */}
          <Link 
            href="/news" 
            className={`transition-colors uppercase tracking-wider ${pathname === "/news" ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}
          >
            News
          </Link>

          {/* Contact Node Router Link */}
          <Link 
            href="/contact" 
            className={`transition-colors uppercase tracking-wider ${pathname === "/contact" ? "text-gold-premium font-bold" : "text-neutral-400 hover:text-platinum"}`}
          >
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
}