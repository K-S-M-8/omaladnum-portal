"use client";

import React from 'react';

export default function Synergy() {
  const corporateAlliances = [
    { 
      division: "D-Num", 
      impact: "Structural Infrastructure", 
      workflow: "Pouring high-specification concrete, site master planning, and executing foundational site development loops under group cost containment parameters." 
    },
    { 
      division: "LADNU", 
      impact: "Automation & Core Tech R&D", 
      workflow: "Embedding proprietary smart building operating systems, integrated IoT sensory arrays, and smart electricity metering frameworks directly into structural blueprints." 
    },
    { 
      division: "Alamo Security", 
      impact: "Tactical Domain Control", 
      workflow: "Deploying automated access controls, thermal perimeter barriers, and synchronized AI video surveillance to drive asset risk indices to absolute minimums." 
    }
  ];

  return (
    <main className="min-h-screen bg-obsidian text-platinum pt-40 pb-20">
      <section className="px-6 max-w-5xl mx-auto">
        <div className="space-y-4 border-b border-neutral-900 pb-12 mb-12">
          <span className="text-[10px] font-mono uppercase tracking-widest text-gold-premium">
            03 // Intra-Group Cross-Pollination
          </span>
          <h1 className="text-3xl md:text-5xl font-semibold uppercase tracking-tighter text-platinum">
            The Shared Ecosystem Matrix
          </h1>
          <p className="text-sm text-neutral-400 font-sans max-w-2xl leading-relaxed">
            Omaladnum does not operate as an isolated real estate company. It serves as the physical domain container for Mundalamo Corporate Holdings&apos; technical divisions to combine assets in real-time.
          </p>
        </div>

        <div className="space-y-6">
          {corporateAlliances.map((alliance) => (
            <div 
              key={alliance.division} 
              className="p-8 bg-neutral-950/60 border border-neutral-900/80 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
            >
              <div>
                <span className="text-xs font-mono text-gold-premium uppercase tracking-widest block">
                  PARTNER DIVISION
                </span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-platinum mt-1">
                  {alliance.division}
                </h3>
              </div>
              <div className="md:col-span-2 space-y-2">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                  Operational Integration Vector // {alliance.impact}
                </span>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                  {alliance.workflow}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}