'use client';

import React, { useState, useMemo } from 'react';
import { useInventory } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import { MetricCard } from '@/components/ui/MetricCard';
import { Badge } from '@/components/ui/Badge';
import { LiveTicker } from '@/components/layout/LiveTicker';
import { formatNumber, exportToCsv } from '@/lib/utils';
import {
  Scale,
  Building2,
  Search,
  Download,
  Layers,
  Coins,
  Filter,
  X,
  UploadCloud,
  Lock,
  ArrowRightLeft,
  Check,
  SlidersHorizontal
} from 'lucide-react';
import { BulkUploadModal } from '@/components/modals/BulkUploadModal';
import { HoldItemModal } from '@/components/modals/HoldItemModal';
import { TransferItemModal } from '@/components/modals/TransferItemModal';

export default function GoldInventoryPage() {
  const {
    goldItems,
    selectedBranch,
    globalSearch,
    goldSpotPrice,
    totalGoldWeightKg,
    acceptTransfer,
    cancelTransfer
  } = useInventory();
  const { isAdmin, currentUser } = useAuth();

  // Modals
  const [isBulkUploadOpen, setIsBulkUploadOpen] = useState<boolean>(false);
  const [holdingItem, setHoldingItem] = useState<{
    id: string;
    tagNo: string;
    item: string;
    branch: string;
    category: 'gold' | 'diamond';
  } | null>(null);
  const [transferringItem, setTransferringItem] = useState<{
    id: string;
    tagNo: string;
    item: string;
    branch: string;
    category: 'gold' | 'diamond';
  } | null>(null);

  // Local Filters
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [weightFilter, setWeightFilter] = useState<string>('ALL');
  const [minWeight, setMinWeight] = useState<string>('');
  const [maxWeight, setMaxWeight] = useState<string>('');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Dynamic unique brands extracted from goldItems
  const uniqueBrands = useMemo(() => {
    const brands = goldItems.map(item => item.brand).filter(Boolean);
    return [...new Set(brands)].sort((a, b) => a.localeCompare(b));
  }, [goldItems]);

  // Dynamic unique weights extracted from goldItems
  const uniqueWeights = useMemo(() => {
    const weights = goldItems.map(item => item.weight).filter(w => w != null && !isNaN(w));
    return [...new Set(weights)].sort((a, b) => a - b);
  }, [goldItems]);

  // Active Filter Calculation
  const filteredItems = useMemo(() => {
    return goldItems.filter(item => {
      const searchTerms = (globalSearch || localSearch).toLowerCase().trim();
      if (searchTerms) {
        const matchesSearch =
          item.tagNo.toLowerCase().includes(searchTerms) ||
          item.certificateNo.toLowerCase().includes(searchTerms) ||
          item.item.toLowerCase().includes(searchTerms) ||
          item.description.toLowerCase().includes(searchTerms) ||
          item.brand.toLowerCase().includes(searchTerms) ||
          item.branch.toLowerCase().includes(searchTerms);
        if (!matchesSearch) return false;
      }

      if (selectedBranch !== 'All Branches') {
        const bKey = selectedBranch.trim().toLowerCase();
        const isCurrentBranch = item.branch.trim().toLowerCase() === bKey;
        const isIncomingToBranch = item.transferInfo?.toBranch.trim().toLowerCase() === bKey;
        if (!isCurrentBranch && !isIncomingToBranch) {
          return false;
        }
      }

      if (selectedBrand !== 'ALL' && item.brand !== selectedBrand) {
        return false;
      }

      if (weightFilter !== 'ALL') {
        if (weightFilter === 'UNDER_1KG' && item.weight >= 1) return false;
        else if (weightFilter === '1KG_TO_5KG' && (item.weight < 1 || item.weight > 5)) return false;
        else if (weightFilter === '5KG_TO_10KG' && (item.weight < 5 || item.weight > 10)) return false;
        else if (weightFilter === 'OVER_10KG' && item.weight <= 10) return false;
        else if (weightFilter.startsWith('EXACT_')) {
          const exactVal = parseFloat(weightFilter.replace('EXACT_', ''));
          if (item.weight !== exactVal) return false;
        }
      }

      if (minWeight && (item.weight || 0) < parseFloat(minWeight)) return false;
      if (maxWeight && (item.weight || 0) > parseFloat(maxWeight)) return false;

      return true;
    });
  }, [goldItems, globalSearch, localSearch, selectedBranch, selectedBrand, weightFilter, minWeight, maxWeight]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const paginatedItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Windowed page numbers so pagination never overflows even with 50+ pages
  const visiblePageNumbers = useMemo(() => {
    const maxBtns = 5;
    let start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + maxBtns - 1);
    start = Math.max(1, end - maxBtns + 1);
    const pages: number[] = [];
    for (let p = start; p <= end; p++) pages.push(p);
    return pages;
  }, [currentPage, totalPages]);

  const activeFilterCount = [
    selectedBrand !== 'ALL',
    weightFilter !== 'ALL',
    minWeight !== '' || maxWeight !== '',
    localSearch.trim() !== ''
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setSelectedBrand('ALL');
    setWeightFilter('ALL');
    setMinWeight('');
    setMaxWeight('');
    setLocalSearch('');
    setCurrentPage(1);
  };

  const handleExport = () => {
    exportToCsv('shine_gold_inventory_manifest.csv', filteredItems);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f7f9fb]">
      <LiveTicker mode="gold" />

      <main className="p-3.5 sm:p-5 md:p-6 w-full flex-1 flex flex-col gap-4 md:gap-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#fed65b]/20 text-[#735c00] text-[10px] font-mono font-bold uppercase tracking-wider border border-[#fed65b]/50">
                Gold Bullion &amp; Vault Specimen
              </span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight font-headline">
              Gold Inventory
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500 font-mono mt-0.5">
              Live Vault Reserves • Spot: ${goldSpotPrice.toFixed(2)}/g
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {isAdmin && (
              <button
                onClick={() => setIsBulkUploadOpen(true)}
                className="flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-2 rounded-xl bg-[#0f172a] text-[#fed65b] text-xs font-bold hover:bg-slate-800 shadow-md flex items-center gap-1.5 transition-all"
              >
                <UploadCloud className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>Bulk Upload</span>
              </button>
            )}
            <button
              onClick={handleExport}
              className="flex-1 sm:flex-initial justify-center px-3 sm:px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Compact 2-Column Mobile / Desktop Bento Metric Cards */}
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <MetricCard
            title="Total Gold Weight"
            value={formatNumber(totalGoldWeightKg, 2)}
            unit="g"
            trend={{ value: '+12.4 g this week', positive: true }}
            icon={<Scale className="w-5 h-5" />}
            accentColor="gold"
          />

          <MetricCard
            title="Active Branches"
            value="14"
            unit="HO & S1–S13"
            subtext="All 14 branches synced"
            icon={<Building2 className="w-5 h-5" />}
            accentColor="emerald"
            extraContent={
              <div className="flex items-center justify-between">
                <div className="flex -space-x-1.5">
                  {['HO', 'S1', 'S2', 'S3'].map(code => (
                    <div
                      key={code}
                      className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[9px] font-bold text-slate-800 font-mono shadow-sm"
                    >
                      {code}
                    </div>
                  ))}
                </div>
                <span className="text-[11px] text-slate-500 font-mono font-medium">+10 more branches</span>
              </div>
            }
          />
        </div>

        {/* Filters Section (Clean Search + Filter Toggle on Mobile, Full Bar on Desktop) */}
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-4 shadow-[0_4px_20px_rgba(15,23,42,0.02)] flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            {/* Search + Mobile Filter Drawer Toggle Row */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={e => {
                    setLocalSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search Tag, Item, Brand, Branch..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 transition-all"
                />
                {localSearch && (
                  <button
                    onClick={() => {
                      setLocalSearch('');
                      setCurrentPage(1);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Mobile-only Filter Drawer Button */}
              <button
                type="button"
                onClick={() => setShowMobileFilters(v => !v)}
                className={`md:hidden px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                  showMobileFilters || activeFilterCount > 0
                    ? 'bg-[#0f172a] text-[#fed65b] border-[#0f172a]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#fed65b] text-[#0f172a] text-[10px] font-mono font-extrabold">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Filter Controls (Collapsible on Mobile, Always Visible on md+) */}
            <div
              className={`${
                showMobileFilters ? 'grid grid-cols-1 sm:grid-cols-2' : 'hidden'
              } md:flex md:flex-wrap gap-2.5 items-center flex-1`}
            >
              {/* Brand Filter */}
              <select
                value={selectedBrand}
                onChange={e => {
                  setSelectedBrand(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer md:min-w-[165px]"
              >
                <option value="ALL">All Refinery Brands ({uniqueBrands.length})</option>
                {uniqueBrands.map(brand => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>

              {/* Weight Presets Filter */}
              <select
                value={weightFilter}
                onChange={e => {
                  setWeightFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer md:min-w-[145px]"
              >
                <option value="ALL">All Presets</option>
                <optgroup label="── Weight Ranges ──">
                  <option value="UNDER_1KG">&lt; 1.0 g</option>
                  <option value="1KG_TO_5KG">1.0 g – 5.0 g</option>
                  <option value="5KG_TO_10KG">5.0 g – 10.0 g</option>
                  <option value="OVER_10KG">&gt; 10.0 g</option>
                </optgroup>
                <optgroup label="── Exact Weights ──">
                  {uniqueWeights.map(w => (
                    <option key={w} value={`EXACT_${w}`}>
                      {formatNumber(w, 3)} g
                    </option>
                  ))}
                </optgroup>
              </select>

              {/* Quick Weight Range Inputs */}
              <div className="flex items-center justify-between md:justify-start gap-1.5 text-xs font-mono sm:col-span-2 md:col-span-1">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Weight:</span>
                <div className="flex items-center flex-1 md:flex-initial justify-center bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5">
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Min"
                    value={minWeight}
                    onChange={e => {
                      setMinWeight(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-14 md:w-12 bg-transparent text-right font-mono text-xs font-bold text-slate-800 focus:outline-none"
                  />
                  <span className="text-slate-400 mx-1.5">-</span>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Max"
                    value={maxWeight}
                    onChange={e => {
                      setMaxWeight(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-14 md:w-12 bg-transparent text-left font-mono text-xs font-bold text-slate-800 focus:outline-none"
                  />
                  <span className="text-slate-400 text-[10px] ml-1">g</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between lg:justify-end">
              <span className="text-[11px] sm:text-xs font-mono text-slate-500">
                Showing <span className="font-bold text-slate-900">{filteredItems.length}</span> vault items
              </span>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="md:hidden text-[11px] font-bold text-rose-600 underline"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Tags */}
          {activeFilterCount > 0 && (
            <div className="hidden md:flex items-center gap-2 flex-wrap pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                <Filter className="w-3 h-3" />
                Active Filters:
              </div>

              {selectedBrand !== 'ALL' && (
                <button
                  onClick={() => {
                    setSelectedBrand('ALL');
                    setCurrentPage(1);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fed65b]/15 text-[#735c00] text-[11px] font-bold border border-[#fed65b]/40 hover:bg-[#fed65b]/30 transition-all"
                >
                  Brand: {selectedBrand}
                  <X className="w-3 h-3" />
                </button>
              )}

              {weightFilter !== 'ALL' && (
                <button
                  onClick={() => {
                    setWeightFilter('ALL');
                    setCurrentPage(1);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200 hover:bg-blue-100 transition-all"
                >
                  Preset:{' '}
                  {weightFilter.startsWith('EXACT_')
                    ? `${formatNumber(parseFloat(weightFilter.replace('EXACT_', '')), 3)} g`
                    : weightFilter === 'UNDER_1KG'
                    ? '< 1.0 g'
                    : weightFilter === '1KG_TO_5KG'
                    ? '1.0 – 5.0 g'
                    : weightFilter === '5KG_TO_10KG'
                    ? '5.0 – 10.0 g'
                    : '> 10.0 g'}
                  <X className="w-3 h-3" />
                </button>
              )}

              {(minWeight || maxWeight) && (
                <button
                  onClick={() => {
                    setMinWeight('');
                    setMaxWeight('');
                    setCurrentPage(1);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fed65b]/20 text-[#735c00] text-[11px] font-bold border border-[#fed65b]/50 hover:bg-[#fed65b]/30 transition-all"
                >
                  Weight: {minWeight || '0'} – {maxWeight || '∞'} g
                  <X className="w-3 h-3" />
                </button>
              )}

              {localSearch.trim() !== '' && (
                <button
                  onClick={() => {
                    setLocalSearch('');
                    setCurrentPage(1);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold border border-slate-200 hover:bg-slate-200 transition-all"
                >
                  Search: &quot;{localSearch}&quot;
                  <X className="w-3 h-3" />
                </button>
              )}

              <button
                onClick={clearAllFilters}
                className="text-[11px] font-bold text-rose-600 hover:text-rose-700 underline underline-offset-2 ml-1"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* =================================================================
            1. MOBILE NATIVE iOS CARD LIST (md:hidden — Zero Horizontal Scroll!)
           ================================================================= */}
        <div className="md:hidden flex flex-col gap-3">
          {paginatedItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">
              No gold assets matched your search filters.
            </div>
          ) : (
            paginatedItems.map(item => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-3.5 shadow-xs space-y-2.5 ${
                  item.holdInfo ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200'
                }`}
              >
                {/* Top Row: Tag + Branch on Left, Weight Pill on Right */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] shrink-0" />
                    <span className="font-mono font-extrabold text-sm text-[#0f172a] truncate">
                      {item.tagNo}
                    </span>
                    <Badge variant="gold" size="sm">
                      {item.branch}
                    </Badge>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-[#fed65b]/25 border border-[#fed65b]/60 font-mono font-extrabold text-xs text-[#735c00] shrink-0">
                    {formatNumber(item.weight, 3)} g
                  </div>
                </div>

                {/* Middle Row: Item Name, Brand, Certificate */}
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-snug">{item.item}</p>
                  {item.description && (
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{item.description}</p>
                  )}
                  <div className="flex items-center gap-2 flex-wrap mt-1.5 text-[11px] font-mono">
                    {item.brand && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-semibold text-slate-700">
                        {item.brand}
                      </span>
                    )}
                    {item.certificateNo && (
                      <span className="text-slate-500">Cert: {item.certificateNo}</span>
                    )}
                  </div>
                </div>

                {/* Bottom Action Row: Full-Width Thumb-Friendly Hold & Transfer */}
                <div className="pt-2 border-t border-slate-100">
                  {item.transferInfo ? (
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 text-[11px] font-mono font-bold">
                        <ArrowRightLeft className="w-3 h-3 text-blue-600" />
                        {item.transferInfo.fromBranch} ➔ {item.transferInfo.toBranch}
                      </span>
                      <div className="flex items-center gap-1.5 ml-auto">
                        {(isAdmin ||
                          currentUser?.branch?.toUpperCase() === item.transferInfo.toBranch.toUpperCase()) && (
                          <button
                            onClick={() =>
                              acceptTransfer('gold', item.id, currentUser?.name || item.transferInfo!.toBranch)
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-mono font-bold"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Accept
                          </button>
                        )}
                        <button
                          onClick={() => cancelTransfer('gold', item.id, currentUser?.name || item.branch)}
                          className="p-1.5 rounded-lg text-rose-600 bg-rose-50 border border-rose-200"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : item.holdInfo ? (
                    <div className="w-full py-1.5 px-3 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 text-xs font-mono font-bold flex items-center justify-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-amber-700" />
                      <span>
                        ON HOLD • {item.holdInfo.branch} ({item.holdInfo.days} Days)
                      </span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() =>
                          setHoldingItem({
                            id: item.id,
                            tagNo: item.tagNo,
                            item: item.item,
                            branch: item.branch,
                            category: 'gold'
                          })
                        }
                        className="py-2 px-3 rounded-xl bg-[#0f172a] text-[#fed65b] text-xs font-mono font-bold flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Hold
                      </button>
                      <button
                        onClick={() =>
                          setTransferringItem({
                            id: item.id,
                            tagNo: item.tagNo,
                            item: item.item,
                            branch: item.branch,
                            category: 'gold'
                          })
                        }
                        className="py-2 px-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 text-xs font-mono font-bold flex items-center justify-center gap-1.5"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5 text-slate-600" />
                        Transfer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* =================================================================
            2. DESKTOP HIGH-DENSITY DATA TABLE (hidden md:flex)
           ================================================================= */}
        <div className="hidden md:flex bg-white border border-slate-200 rounded-xl shadow-[0_4px_24px_rgba(15,23,42,0.03)] overflow-hidden flex-col flex-1">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[950px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 sticky top-0 z-10 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                  <th className="px-5 py-3.5 w-[140px]">TAG NUMBER</th>
                  <th className="px-5 py-3.5">ITEM</th>
                  <th className="px-5 py-3.5 w-[160px]">CERTIFICATE NUMBER</th>
                  <th className="px-5 py-3.5">DESCRIPTION</th>
                  <th className="px-5 py-3.5 w-[130px]">BRAND</th>
                  <th className="px-5 py-3.5 text-right w-[120px]">WEIGHT</th>
                  <th className="px-5 py-3.5 w-[130px]">BRANCH</th>
                  <th className="px-5 py-3.5 text-right w-[180px]">HOLD / STATUS</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs">
                {paginatedItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                      No gold assets matched your search filters.
                    </td>
                  </tr>
                ) : (
                  paginatedItems.map(item => (
                    <tr
                      key={item.id}
                      className={`luxury-row transition-colors ${
                        item.holdInfo ? 'bg-amber-50/40 hover:bg-amber-50/70' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="px-5 py-3.5 font-mono font-bold text-[#0f172a]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                          {item.tagNo}
                        </div>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#fed65b]/20 flex items-center justify-center text-[#735c00] shrink-0">
                            {item.item.toLowerCase().includes('coin') ? (
                              <Coins className="w-3.5 h-3.5" />
                            ) : (
                              <Layers className="w-3.5 h-3.5" />
                            )}
                          </div>
                          <span className="font-semibold text-slate-900">{item.item}</span>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 font-mono text-slate-600 font-medium">
                        {item.certificateNo}
                      </td>

                      <td className="px-5 py-3.5 text-slate-600 max-w-[240px] truncate">
                        {item.description}
                      </td>

                      <td className="px-5 py-3.5 font-semibold text-slate-800">{item.brand}</td>

                      <td className="px-5 py-3.5 font-mono font-bold text-right text-slate-900">
                        {formatNumber(item.weight, 3)}{' '}
                        <span className="text-[10px] font-normal text-slate-400">g</span>
                      </td>

                      <td className="px-5 py-3.5">
                        <Badge variant="gold" icon={<span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />}>
                          {item.branch}
                        </Badge>
                      </td>

                      <td className="px-5 py-3.5 text-right">
                        {item.transferInfo ? (
                          <div className="inline-flex items-center justify-end gap-1.5 flex-wrap">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 text-[11px] font-mono font-bold">
                              <ArrowRightLeft className="w-3 h-3 text-blue-600" />
                              {item.transferInfo.fromBranch} ➔ {item.transferInfo.toBranch}
                            </span>
                            {(isAdmin ||
                              currentUser?.branch?.toUpperCase() === item.transferInfo.toBranch.toUpperCase()) && (
                              <button
                                onClick={() =>
                                  acceptTransfer('gold', item.id, currentUser?.name || item.transferInfo!.toBranch)
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-mono font-bold shadow-xs transition-all cursor-pointer"
                              >
                                <Check className="w-3 h-3" />
                                Accept ({item.transferInfo.toBranch})
                              </button>
                            )}
                            <button
                              onClick={() => cancelTransfer('gold', item.id, currentUser?.name || item.branch)}
                              className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Cancel Transfer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : item.holdInfo ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-mono font-bold">
                            <Lock className="w-3 h-3 text-amber-700" />
                            ON HOLD • {item.holdInfo.branch} ({item.holdInfo.days}D)
                          </span>
                        ) : (
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              onClick={() =>
                                setHoldingItem({
                                  id: item.id,
                                  tagNo: item.tagNo,
                                  item: item.item,
                                  branch: item.branch,
                                  category: 'gold'
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[#fed65b] text-[11px] font-mono font-bold shadow-xs transition-all cursor-pointer"
                            >
                              <Lock className="w-3 h-3" />
                              Hold
                            </button>
                            <button
                              onClick={() =>
                                setTransferringItem({
                                  id: item.id,
                                  tagNo: item.tagNo,
                                  item: item.item,
                                  branch: item.branch,
                                  category: 'gold'
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-[11px] font-mono font-bold transition-all cursor-pointer"
                            >
                              <ArrowRightLeft className="w-3 h-3 text-slate-600" />
                              Transfer
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Overflow-Proof Pagination Footer (Works for Both Mobile Cards & Desktop Table) */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
          <span className="text-[11px] sm:text-xs text-slate-500 font-mono">
            Page <span className="font-bold text-slate-900">{currentPage}</span> / {totalPages}
            <span className="hidden sm:inline"> ({filteredItems.length} total entries)</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Prev
            </button>

            <div className="hidden sm:flex items-center gap-1">
              {visiblePageNumbers.map(pageNum => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all ${
                    currentPage === pageNum
                      ? 'bg-[#0f172a] text-[#fed65b]'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </main>

      <BulkUploadModal
        isOpen={isBulkUploadOpen}
        onClose={() => setIsBulkUploadOpen(false)}
        targetCategory="gold"
      />

      <HoldItemModal
        isOpen={!!holdingItem}
        onClose={() => setHoldingItem(null)}
        item={holdingItem}
      />

      <TransferItemModal
        isOpen={!!transferringItem}
        onClose={() => setTransferringItem(null)}
        item={transferringItem}
      />
    </div>
  );
}
