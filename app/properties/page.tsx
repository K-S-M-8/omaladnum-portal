// app/properties/page.tsx
"use client";

import React, { useState, Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import { REAL_ESTATE_LISTINGS } from '@/components/omaladnumData';

type IntentType = 'all' | 'buy' | 'rent';
type SectorType = 'all' | 'residential' | 'commercial' | 'industrial' | 'land' | 'development';
type SortType = 'default' | 'price-asc' | 'price-desc' | 'index-asc';

interface RealEstateListing {
  id: string;
  title: string;
  location: string;
  specs: string;
  price: string;
  image: string;
  intent: 'buy' | 'rent';
  sector: Exclude<SectorType, 'all'>;
}

interface FilterPanelProps {
  intent: IntentType;
  sector: SectorType;
  sortOrder: SortType;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  onUpdateIntent: (mode: IntentType) => void;
  onUpdateSector: (segment: SectorType) => void;
  onUpdateSort: (order: SortType) => void;
  onSync: (key: string, value: string) => void;
}

function PropertiesMarketplace() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const intentQuery = searchParams.get('intent');
  const initialIntent: IntentType = (intentQuery === 'buy' || intentQuery === 'rent') ? intentQuery : 'all';

  const sectorQuery = searchParams.get('sector');
  const validSectors: SectorType[] = ['residential', 'commercial', 'industrial', 'land', 'development'];
  const initialSector: SectorType = validSectors.includes(sectorQuery as SectorType) ? (sectorQuery as SectorType) : 'all';

  const sortQuery = searchParams.get('sort');
  const validSorts: SortType[] = ['default', 'price-asc', 'price-desc', 'index-asc'];
  const initialSort: SortType = validSorts.includes(sortQuery as SortType) ? (sortQuery as SortType) : 'default';

  const initialSearch = searchParams.get('search') || '';
  const activePropertyId = searchParams.get('id');

  const [intent, setIntent] = useState<IntentType>(initialIntent);
  const [sector, setSector] = useState<SectorType>(initialSector);
  const [sortOrder, setSortOrder] = useState<SortType>(initialSort);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);

  const executeParamSync = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (value && value !== 'all' && value !== 'default') {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }
    router.push(`${pathname}?${nextParams.toString()}`, { scroll: false });
  };

  const handleSearchClearance = () => {
    setIntent('all');
    setSector('all');
    setSortOrder('default');
    setSearchQuery('');
    router.push(pathname, { scroll: false });
  };

  const filteredProperties = (REAL_ESTATE_LISTINGS as RealEstateListing[]).filter(item => {
    const matchIntent = intent === 'all' || item.intent === intent;
    const matchSector = sector === 'all' || item.sector === sector;
    
    const cleaningQuery = searchQuery.toLowerCase().trim();
    return matchIntent && matchSector && (!cleaningQuery || 
      item.title.toLowerCase().includes(cleaningQuery) ||
      item.location.toLowerCase().includes(cleaningQuery) ||
      item.id.toLowerCase().includes(cleaningQuery) ||
      item.specs.toLowerCase().includes(cleaningQuery));
  });

  const parseNumericPrice = (priceStr: string): number => {
    const numbers = priceStr.replace(/[^0-9]/g, '');
    return numbers ? parseInt(numbers, 10) : 0;
  };

  const displayProperties = [...filteredProperties].sort((a, b) => {
    if (sortOrder === 'price-asc') {
      return parseNumericPrice(a.price) - parseNumericPrice(b.price);
    }
    if (sortOrder === 'price-desc') {
      return parseNumericPrice(b.price) - parseNumericPrice(a.price);
    }
    if (sortOrder === 'index-asc') {
      return a.id.localeCompare(b.id);
    }
    return 0;
  });

  const selectedProperty = (REAL_ESTATE_LISTINGS as RealEstateListing[]).find(p => p.id === activePropertyId);

  return (
    <main className="bg-obsidian min-h-screen text-zinc-100 pt-36 pb-20 px-6 font-mono">
      <div className="max-w-7xl mx-auto">
        
        {/* Portal Header Block */}
        <div className="border-b border-neutral-900 pb-6 mb-10">
          <span className="text-[10px] tracking-[0.3em] text-gold-premium font-bold block mb-1 uppercase">
            Omaladnum Brokerage Matrix
          </span>
          <h1 className="text-2xl md:text-4xl uppercase font-light tracking-wide text-zinc-100">
            Real Estate Portfolio Clearing Engine
          </h1>
        </div>

        {/* Modular Control Filtration Component */}
        <FilterControlsPanel 
          intent={intent}
          sector={sector}
          sortOrder={sortOrder}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onUpdateIntent={(mode) => { setIntent(mode); executeParamSync('intent', mode); }}
          onUpdateSector={(seg) => { setSector(seg); executeParamSync('sector', seg); }}
          onUpdateSort={(order) => { setSortOrder(order); executeParamSync('sort', order); }}
          onSync={executeParamSync}
        />

        {/* Real-time Ledger Grid Output */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProperties.length > 0 ? (
            displayProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                onSelect={(id) => {
                  const nextParams = new URLSearchParams(searchParams.toString());
                  nextParams.set('id', id);
                  router.push(`${pathname}?${nextParams.toString()}`, { scroll: false });
                }} 
              />
            ))
          ) : (
            <div className="col-span-full border border-dashed border-neutral-800 text-center py-16 rounded bg-neutral-950/40">
              <p className="text-zinc-400 text-xs uppercase tracking-wider">
                No active listing allocations match your targeted matrix criteria.
              </p>
              <button 
                type="button"
                onClick={handleSearchClearance} 
                className="mt-4 text-xs font-bold text-gold-premium hover:underline uppercase"
              >
                Reset System Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Deep Side Sheet Overlay Detail Presentation */}
      {selectedProperty && (
        <PropertyDetailOverlay 
          property={selectedProperty} 
          onClose={() => {
            const nextParams = new URLSearchParams(searchParams.toString());
            nextParams.delete('id');
            router.push(`${pathname}?${nextParams.toString()}`, { scroll: false });
          }} 
        />
      )}
    </main>
  );
}

// Sub-Component: Interactive Filtration & Metric Sorting Panel
function FilterControlsPanel({
  intent,
  sector,
  sortOrder,
  searchQuery,
  setSearchQuery,
  onUpdateIntent,
  onUpdateSector,
  onUpdateSort,
  onSync
}: FilterPanelProps) {
  return (
    <div className="bg-neutral-950 border border-neutral-900 p-6 rounded mb-10 space-y-6 text-xs">
      {/* Search Input Field */}
      <div className="space-y-2">
        <label className="text-zinc-400 uppercase tracking-widest block font-bold">Vector Matrix Search</label>
        <div className="relative flex items-center">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              onSync('search', e.target.value);
            }}
            placeholder="Query by installation location, sector specs, listing indices..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded p-3 pl-4 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium uppercase tracking-wider placeholder-zinc-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => { setSearchQuery(''); onSync('search', ''); }}
              className="absolute right-4 text-zinc-400 hover:text-gold-premium text-[10px] font-bold transition-colors"
            >
              CLEAR
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Loop Intent Filter */}
        <div className="space-y-2">
          <label className="text-zinc-400 uppercase tracking-widest block font-bold">Transaction Loop</label>
          <div className="grid grid-cols-3 gap-2">
            {(['all', 'buy', 'rent'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onUpdateIntent(mode)}
                className={`py-2 border uppercase text-center rounded text-[11px] font-bold tracking-wider transition-all ${
                  intent === mode 
                    ? 'bg-gold-premium text-obsidian border-gold-premium font-black' 
                    : 'bg-transparent text-zinc-400 border-neutral-800 hover:border-neutral-600'
                }`}
              >
                {mode === 'all' ? 'All Units' : mode === 'buy' ? 'For Sale' : 'To Lease'}
              </button>
            ))}
          </div>
        </div>

        {/* Sector Group Target Allocation */}
        <div className="space-y-2">
          <label className="text-zinc-400 uppercase tracking-widest block font-bold">Asset Sector Segment</label>
          <select
            value={sector}
            onChange={(e) => onUpdateSector(e.target.value as SectorType)}
            className="w-full bg-neutral-900 border border-neutral-800 rounded p-2.5 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium uppercase tracking-wider h-[34px]"
          >
            <option value="all" className="bg-neutral-900 text-zinc-100">Show All Asset Categories</option>
            <option value="residential" className="bg-neutral-900 text-zinc-100">Residential High-Rises</option>
            <option value="commercial" className="bg-neutral-900 text-zinc-100">Grade-A Commercial Hubs</option>
            <option value="industrial" className="bg-neutral-900 text-zinc-100">Logistical &amp; Industrial Zones</option>
            <option value="land" className="bg-neutral-900 text-zinc-100">Strategic Greenfield Land</option>
            <option value="development" className="bg-neutral-900 text-zinc-100">New Developments Pipeline</option>
          </select>
        </div>

        {/* Systematic Clearing Pipeline Sorting Engine */}
        <div className="space-y-2">
          <label className="text-zinc-400 uppercase tracking-widest block font-bold">Sort Matrix Sequencing</label>
          <select
            value={sortOrder}
            onChange={(e) => onUpdateSort(e.target.value as SortType)}
            className="w-full bg-neutral-900 border border-neutral-800 rounded p-2.5 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium uppercase tracking-wider h-[34px]"
          >
            <option value="default" className="bg-neutral-900 text-zinc-100">Default Clearing Sequence</option>
            <option value="price-asc" className="bg-neutral-900 text-zinc-100">Price Metric: Lowest Base First</option>
            <option value="price-desc" className="bg-neutral-900 text-zinc-100">Price Metric: Highest Yield First</option>
            <option value="index-asc" className="bg-neutral-900 text-zinc-100">System Matrix: Alpha Listing ID</option>
          </select>
        </div>
      </div>
    </div>
  );
}

// Sub-Component: Portfolio Metric Structural Record Card
function PropertyCard({ property, onSelect }: { property: RealEstateListing, onSelect: (id: string) => void }) {
  return (
    <div 
      onClick={() => onSelect(property.id)}
      className="group bg-neutral-950 border border-neutral-900 rounded overflow-hidden flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 cursor-pointer"
    >
      <div className="h-56 w-full relative overflow-hidden bg-neutral-900 border-b border-neutral-900">
        <Image 
          src={property.image} 
          alt={property.title} 
          fill
          sizes="(max-w-7xl) 33vw, 100vw"
          priority={true}
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-80 group-hover:opacity-100" 
        />
        <div className="absolute top-3 left-3 z-10 bg-obsidian/90 backdrop-blur border border-neutral-800 rounded px-2 py-0.5 text-[9px] uppercase font-bold text-gold-premium tracking-widest">
          {property.intent === 'buy' ? 'Acquisition' : 'Leasing Node'}
        </div>
        {property.sector === 'development' && (
          <div className="absolute top-3 right-3 z-10 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded px-2 py-0.5 text-[8px] font-bold tracking-widest">
            PROPOSED DEV
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[10px] text-zinc-400">
            <span>{property.id}</span>
            <span className="uppercase tracking-wider">{property.location}</span>
          </div>
          <h3 className="text-sm font-medium uppercase tracking-wide text-zinc-100 group-hover:text-gold-premium transition-colors">
            {property.title}
          </h3>
          <p className="text-[11px] text-zinc-300 font-sans leading-relaxed pt-1 line-clamp-2">
            {property.specs}
          </p>
        </div>

        <div className="border-t border-neutral-900 pt-3 mt-2 flex justify-between items-center">
          <span className="text-xs font-bold text-zinc-100 tracking-tight">{property.price}</span>
          <span className="text-[10px] uppercase tracking-widest text-gold-premium group-hover:translate-x-1 transition-transform">
            Secure Node ➔
          </span>
        </div>
      </div>
    </div>
  );
}

// Sub-Component: Extended Underwriting Blueprint Flyout Overlay
function PropertyDetailOverlay({ property, onClose }: { property: RealEstateListing, onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-obsidian/85 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-neutral-950 border-l border-neutral-900 h-full overflow-y-auto p-8 md:p-12 shadow-2xl flex flex-col justify-between space-y-8 animate-slide-in">
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-neutral-900 pb-4">
            <div className="font-mono text-[10px] text-zinc-400 space-x-2">
              <span className="text-gold-premium font-bold">{property.id}</span>
              <span>{"//"}</span>
              <span className="uppercase">{property.location}</span>
            </div>
            <button onClick={onClose} className="text-zinc-400 hover:text-gold-premium text-[11px] uppercase tracking-wider transition-colors">
              [ Close Window ✕ ]
            </button>
          </div>

          <div className="h-72 w-full relative overflow-hidden bg-neutral-900 rounded border border-neutral-900">
            <Image src={property.image} alt={property.title} fill priority className="object-cover" />
          </div>

          <div className="space-y-2">
            <span className="inline-block bg-neutral-900 border border-neutral-800 text-gold-premium text-[9px] uppercase tracking-widest px-3 py-1 rounded font-bold">
              {property.intent === 'buy' ? 'Asset Acquisition' : 'Corporate Lease Framework'}
            </span>
            <h2 className="text-xl md:text-2xl uppercase tracking-wide text-zinc-100">{property.title}</h2>
            <div className="text-lg font-bold text-gold-premium pt-1">{property.price}</div>
          </div>

          <div className="space-y-3 bg-neutral-900/40 border border-neutral-900 p-5 rounded font-sans">
            <h4 className="font-mono text-[10px] uppercase font-bold tracking-widest text-zinc-400 mb-1">
              Architectural Specifications &amp; Core Parameters
            </h4>
            <p className="text-zinc-200 text-xs leading-relaxed">{property.specs}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-neutral-900 pt-6 font-mono text-[11px]">
            <div className="space-y-1">
              <span className="text-zinc-400 block uppercase text-[10px]">Security Infrastructure</span>
              <span className="text-zinc-100 uppercase font-bold">Biometric Vault / 24-7 Tactical Control</span>
            </div>
            <div className="space-y-1">
              <span className="text-zinc-400 block uppercase text-[10px]">Power &amp; Redundancy</span>
              <span className="text-zinc-100 uppercase font-bold">Dual Grid Automation + Solar Matrix</span>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-6">
          <button 
            type="button"
            onClick={() => alert(`Initiating institutional secure underwriting process for node ${property.id}.`)}
            className="w-full bg-gold-premium hover:bg-yellow-600 text-obsidian text-xs font-bold uppercase tracking-widest py-4 rounded transition-all flex justify-center items-center gap-2"
          >
            Execute Transaction Underwriting ➔
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="bg-obsidian min-h-screen text-zinc-400 p-24 font-mono text-xs">Syncing real estate indices...</div>}>
      <PropertiesMarketplace />
    </Suspense>
  );
}