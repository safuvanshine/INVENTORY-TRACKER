'use client';

import React, { useState, useMemo } from 'react';
import { useInventory } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/Badge';
import { MetricCard } from '@/components/ui/MetricCard';
import { LiveTicker } from '@/components/layout/LiveTicker';
import { formatUsd, formatNumber, exportToCsv } from '@/lib/utils';
import {
  Gem,
  Filter,
  Download,
  Search,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  BarChart3,
  X,
  Award,
  UploadCloud,
  Lock,
  ArrowRightLeft,
  Check,
  SlidersHorizontal
} from 'lucide-react';
import { BulkUploadModal } from '@/components/modals/BulkUploadModal';
import { HoldItemModal } from '@/components/modals/HoldItemModal';
import { TransferItemModal } from '@/components/modals/TransferItemModal';

export default function DiamondsPage() {
  const {
    diamondItems,
    selectedBranch,
    globalSearch,
    totalDiamondCarats,
    acceptTransfer,
    cancelTransfer
  } = useInventory();
  const { isAdmin, currentUser } = useAuth();

  // Modals state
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

  // Filters State
  const [selectedItemFilter, setSelectedItemFilter] = useState<string>('ALL');
  const [selectedShape, setSelectedShape] = useState<string>('ALL');
  const [selectedClarity, setSelectedClarity] = useState<string>('ALL');
  const [selectedColour, setSelectedColour] = useState<string>('ALL');
  const [selectedStoneType, setSelectedStoneType] = useState<string>('ALL');
  const [selectedBranchFilter, setSelectedBranchFilter] = useState<string>('ALL');
  const [minWeight, setMinWeight] = useState<string>('');
  const [maxWeight, setMaxWeight] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [showMobileAnalytics, setShowMobileAnalytics] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const uniqueItems = useMemo(() => {
    const list = diamondItems.map(i => i.item?.trim()).filter(Boolean);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));
  }, [diamondItems]);

  const uniqueShapes = useMemo(() => {
    const list = diamondItems.map(i => i.shape?.trim()).filter(Boolean);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));
  }, [diamondItems]);

  const uniqueClarities = useMemo(() => {
    const list = diamondItems.map(i => i.clarity?.trim()).filter(Boolean);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));
  }, [diamondItems]);

  const uniqueColours = useMemo(() => {
    const list = diamondItems.map(i => i.colour?.trim()).filter(Boolean);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));
  }, [diamondItems]);

  const uniqueBranches = useMemo(() => {
    const list = diamondItems.map(i => i.branch?.trim()).filter(Boolean);
    return Array.from(new Set(list)).sort((a, b) => a.localeCompare(b));
  }, [diamondItems]);

  // Visual Chart Distributions: Shape Breakdown
  const shapeDistribution = useMemo(() => {
    const map: { [key: string]: { count: number; totalCarat: number; totalValue: number } } = {};
    diamondItems.forEach(item => {
      const s = item.shape?.trim() || 'Other';
      if (!map[s]) {
        map[s] = { count: 0, totalCarat: 0, totalValue: 0 };
      }
      map[s].count += 1;
      map[s].totalCarat += item.carat || 0;
      map[s].totalValue += item.tagPrice || 0;
    });

    const totalCount = diamondItems.length || 1;
    return Object.entries(map)
      .map(([shape, data]) => ({
        shape,
        ...data,
        percentage: Math.round((data.count / totalCount) * 100)
      }))
      .sort((a, b) => b.count - a.count);
  }, [diamondItems]);

  // Clarity Distribution
  const clarityDistribution = useMemo(() => {
    const map: { [key: string]: number } = {};
    diamondItems.forEach(item => {
      const c = item.clarity?.trim() || 'Other';
      map[c] = (map[c] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [diamondItems]);

  // Filter diamonds
  const filteredDiamonds = useMemo(() => {
    return diamondItems.filter(item => {
      const searchTerms = (globalSearch || localSearch).toLowerCase().trim();
      if (searchTerms) {
        const matches =
          item.tagNo.toLowerCase().includes(searchTerms) ||
          item.item.toLowerCase().includes(searchTerms) ||
          item.certificateNo.toLowerCase().includes(searchTerms) ||
          item.description.toLowerCase().includes(searchTerms) ||
          item.shape.toLowerCase().includes(searchTerms) ||
          item.branch.toLowerCase().includes(searchTerms) ||
          item.clarity.toLowerCase().includes(searchTerms) ||
          item.colour.toLowerCase().includes(searchTerms);
        if (!matches) return false;
      }

      if (selectedBranch !== 'All Branches') {
        const bKey = selectedBranch.trim().toLowerCase();
        const isCurrentBranch = item.branch.trim().toLowerCase() === bKey;
        const isIncomingToBranch = item.transferInfo?.toBranch.trim().toLowerCase() === bKey;
        if (!isCurrentBranch && !isIncomingToBranch) {
          return false;
        }
      }

      if (selectedItemFilter !== 'ALL' && item.item?.trim() !== selectedItemFilter) {
        return false;
      }

      if (selectedBranchFilter !== 'ALL' && item.branch !== selectedBranchFilter) {
        return false;
      }

      if (selectedShape !== 'ALL' && item.shape !== selectedShape) {
        return false;
      }

      if (selectedClarity !== 'ALL' && item.clarity !== selectedClarity) {
        return false;
      }

      if (selectedColour !== 'ALL' && item.colour !== selectedColour) {
        return false;
      }

      if (selectedStoneType !== 'ALL') {
        const isLab =
          item.description?.toLowerCase().includes('lab') ||
          item.item?.toLowerCase().includes('lab') ||
          item.stoneType === 'Lab Grown';
        if (selectedStoneType === 'Lab Grown' && !isLab) return false;
        if (selectedStoneType === 'Natural' && isLab) return false;
      }

      if (minWeight && (item.carat || 0) < parseFloat(minWeight)) return false;
      if (maxWeight && (item.carat || 0) > parseFloat(maxWeight)) return false;

      if (minPrice && (item.tagPrice || 0) < parseFloat(minPrice)) return false;
      if (maxPrice && (item.tagPrice || 0) > parseFloat(maxPrice)) return false;

      return true;
    });
  }, [
    diamondItems,
    globalSearch,
    localSearch,
    selectedBranch,
    selectedItemFilter,
    selectedBranchFilter,
    selectedShape,
    selectedClarity,
    selectedColour,
    selectedStoneType,
    minWeight,
    maxWeight,
    minPrice,
    maxPrice
  ]);

  const filteredCarats = useMemo(() => {
    return filteredDiamonds.reduce((sum, item) => sum + (item.carat || 0), 0);
  }, [filteredDiamonds]);

  const totalPages = Math.ceil(filteredDiamonds.length / itemsPerPage) || 1;
  const paginatedItems = filteredDiamonds.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const activeFiltersCount = [
    selectedItemFilter !== 'ALL',
    selectedShape !== 'ALL',
    selectedClarity !== 'ALL',
    selectedColour !== 'ALL',
    selectedBranchFilter !== 'ALL',
    selectedStoneType !== 'ALL',
    minWeight !== '' || maxWeight !== '',
    minPrice !== '' || maxPrice !== '',
    localSearch.trim() !== ''
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setSelectedItemFilter('ALL');
    setSelectedShape('ALL');
    setSelectedClarity('ALL');
    setSelectedColour('ALL');
    setSelectedBranchFilter('ALL');
    setSelectedStoneType('ALL');
    setMinWeight('');
    setMaxWeight('');
    setMinPrice('');
    setMaxPrice('');
    setLocalSearch('');
    setCurrentPage(1);
  };

  const handleExport = () => {
    exportToCsv('shine_diamonds_inventory_manifest.csv', filteredDiamonds);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f7f9fb]">
      <LiveTicker mode="diamonds" />

      <main className="p-3.5 sm:p-5 md:p-6 w-full flex-1 flex flex-col gap-4 md:gap-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-mono font-bold uppercase tracking-wider border border-emerald-200">
                Certified Precious Gemstones &amp; Solitaires
              </span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight font-headline">
              Diamond Inventory
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500 font-mono mt-0.5">
              GIA &amp; IGI Verified Lots • Total Weight: {formatNumber(totalDiamondCarats, 2)} ct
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

        {/* Compact 2-Column Mobile / Desktop Metric Cards */}
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <MetricCard
            title="Total Weight"
            value={formatNumber(filteredCarats, 2)}
            unit="ct"
            trend={{ value: `${filteredDiamonds.length} Certified Stones`, positive: true }}
            icon={<Gem className="w-5 h-5" />}
            accentColor="emerald"
          />

          <MetricCard
            title="Shape Varieties"
            value={uniqueShapes.length.toString()}
            unit="Shapes"
            subtext={`Top: ${shapeDistribution[0]?.shape || 'None'}`}
            icon={<Award className="w-5 h-5" />}
            accentColor="gold"
            extraContent={
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Top Cut:</span>
                <span className="font-bold text-slate-900">
                  {shapeDistribution[0]?.shape || 'None'} ({shapeDistribution[0]?.count || 0} pcs)
                </span>
              </div>
            }
          />
        </div>

        {/* ===== VISUAL CHART: COLLAPSIBLE ON MOBILE, EXPANDED ON DESKTOP ===== */}
        <section className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-6 shadow-sm flex flex-col gap-4">
          <div
            onClick={() => setShowMobileAnalytics(v => !v)}
            className="flex items-center justify-between gap-2 cursor-pointer md:cursor-default"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="font-headline font-bold text-xs sm:text-sm text-slate-900 truncate">
                  Shape &amp; Clarity Breakdown
                </h3>
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">
                  {diamondItems.length} stones analyzed • Tap shape to filter
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-block text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                {diamondItems.length} Items
              </span>
              <button
                type="button"
                aria-label="Toggle Analytics"
                className="md:hidden p-1.5 rounded-lg bg-slate-100 text-slate-600"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showMobileAnalytics ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>

          <div className={`${showMobileAnalytics ? 'flex' : 'hidden'} md:flex flex-col gap-4 pt-2 border-t border-slate-100`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {shapeDistribution.slice(0, 6).map(item => (
                <div
                  key={item.shape}
                  onClick={() => {
                    setSelectedShape(selectedShape === item.shape ? 'ALL' : item.shape);
                    setCurrentPage(1);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedShape === item.shape
                      ? 'border-[#065f46] bg-emerald-50/60 ring-2 ring-emerald-500/20'
                      : 'border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      <span className="font-bold text-slate-900">{item.shape}</span>
                    </div>
                    <span className="font-mono font-bold text-slate-700">
                      {item.count} ({item.percentage}%)
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden mb-1.5">
                    <div
                      className="bg-[#065f46] h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>{formatNumber(item.totalCarat, 2)} ct</span>
                    <span className="font-semibold text-emerald-800">{formatUsd(item.totalValue)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 text-xs font-mono">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Clarity:</span>
                {clarityDistribution.map(([grade, count]) => (
                  <button
                    key={grade}
                    onClick={() => {
                      setSelectedClarity(selectedClarity === grade ? 'ALL' : grade);
                      setCurrentPage(1);
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${
                      selectedClarity === grade
                        ? 'bg-[#0f172a] text-[#fed65b]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {grade}: <span className="font-normal">{count}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Colour:</span>
                {uniqueColours.slice(0, 6).map(colour => (
                  <button
                    key={colour}
                    onClick={() => {
                      setSelectedColour(selectedColour === colour ? 'ALL' : colour);
                      setCurrentPage(1);
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all ${
                      selectedColour === colour
                        ? 'bg-emerald-800 text-white'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-[#065f46] border border-emerald-200'
                    }`}
                  >
                    {colour}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== FILTER BAR (Search + Mobile Toggle on Phone, Full Bar on Desktop) ===== */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-[0_4px_20px_rgba(15,23,42,0.02)] flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Search + Mobile Filter Drawer Toggle */}
            <div className="flex items-center gap-2 w-full lg:w-64">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={e => {
                    setLocalSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search Tag No, Item, Desc, Cert..."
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

              <button
                type="button"
                onClick={() => setShowMobileFilters(v => !v)}
                className={`md:hidden px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all ${
                  showMobileFilters || activeFiltersCount > 0
                    ? 'bg-[#0f172a] text-[#fed65b] border-[#0f172a]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#fed65b] text-[#0f172a] text-[10px] font-mono font-extrabold">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            {/* Dynamic Filter Dropdowns & Ranges */}
            <div
              className={`${
                showMobileFilters ? 'grid grid-cols-2' : 'hidden'
              } md:flex md:flex-wrap items-center gap-2 flex-1`}
            >
              <select
                value={selectedItemFilter}
                onChange={e => {
                  setSelectedItemFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Items ({uniqueItems.length})</option>
                {uniqueItems.map(it => (
                  <option key={it} value={it}>
                    {it}
                  </option>
                ))}
              </select>

              <select
                value={selectedBranchFilter}
                onChange={e => {
                  setSelectedBranchFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Branches ({uniqueBranches.length})</option>
                {uniqueBranches.map(b => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              <select
                value={selectedShape}
                onChange={e => {
                  setSelectedShape(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Shapes ({uniqueShapes.length})</option>
                {uniqueShapes.map(shape => (
                  <option key={shape} value={shape}>
                    {shape}
                  </option>
                ))}
              </select>

              <select
                value={selectedClarity}
                onChange={e => {
                  setSelectedClarity(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Clarity ({uniqueClarities.length})</option>
                {uniqueClarities.map(clarity => (
                  <option key={clarity} value={clarity}>
                    {clarity}
                  </option>
                ))}
              </select>

              <select
                value={selectedColour}
                onChange={e => {
                  setSelectedColour(e.target.value);
                  setCurrentPage(1);
                }}
                className="col-span-2 md:col-span-1 w-full md:w-auto px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Colours ({uniqueColours.length})</option>
                {uniqueColours.map(colour => (
                  <option key={colour} value={colour}>
                    Color {colour}
                  </option>
                ))}
              </select>

              {/* Weight & Price BC Ranges */}
              <div className="col-span-2 md:col-span-1 flex flex-wrap items-center gap-2 text-xs font-mono md:ml-auto">
                <div className="flex items-center gap-1.5 flex-1 md:flex-initial">
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Weight:</span>
                  <div className="flex items-center flex-1 justify-center bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5">
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Min"
                      value={minWeight}
                      onChange={e => {
                        setMinWeight(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-11 bg-transparent text-right font-mono text-xs font-bold text-slate-800 focus:outline-none"
                    />
                    <span className="text-slate-400 mx-1">-</span>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Max"
                      value={maxWeight}
                      onChange={e => {
                        setMaxWeight(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-11 bg-transparent text-left font-mono text-xs font-bold text-slate-800 focus:outline-none"
                    />
                    <span className="text-slate-400 text-[10px] ml-1">ct</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-1 md:flex-initial">
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Price BC:</span>
                  <div className="flex items-center flex-1 justify-center bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5">
                    <input
                      type="number"
                      step="100"
                      placeholder="Min"
                      value={minPrice}
                      onChange={e => {
                        setMinPrice(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-14 bg-transparent text-right font-mono text-xs font-bold text-slate-800 focus:outline-none"
                    />
                    <span className="text-slate-400 mx-1">-</span>
                    <input
                      type="number"
                      step="100"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={e => {
                        setMaxPrice(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-14 bg-transparent text-left font-mono text-xs font-bold text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {activeFiltersCount > 0 && (
            <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-100 text-[11px] font-mono">
              <span className="text-slate-500 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Active:
              </span>

              {selectedItemFilter !== 'ALL' && (
                <button
                  onClick={() => setSelectedItemFilter('ALL')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-bold"
                >
                  Item: {selectedItemFilter} <X className="w-3 h-3" />
                </button>
              )}

              {selectedShape !== 'ALL' && (
                <button
                  onClick={() => setSelectedShape('ALL')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold"
                >
                  Shape: {selectedShape} <X className="w-3 h-3" />
                </button>
              )}

              {selectedClarity !== 'ALL' && (
                <button
                  onClick={() => setSelectedClarity('ALL')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-bold"
                >
                  Clarity: {selectedClarity} <X className="w-3 h-3" />
                </button>
              )}

              {selectedColour !== 'ALL' && (
                <button
                  onClick={() => setSelectedColour('ALL')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-bold"
                >
                  Colour: {selectedColour} <X className="w-3 h-3" />
                </button>
              )}

              {selectedBranchFilter !== 'ALL' && (
                <button
                  onClick={() => setSelectedBranchFilter('ALL')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-bold"
                >
                  Branch: {selectedBranchFilter} <X className="w-3 h-3" />
                </button>
              )}

              {(minWeight || maxWeight) && (
                <button
                  onClick={() => {
                    setMinWeight('');
                    setMaxWeight('');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-bold"
                >
                  Weight: {minWeight || '0'} - {maxWeight || '∞'} ct <X className="w-3 h-3" />
                </button>
              )}

              {(minPrice || maxPrice) && (
                <button
                  onClick={() => {
                    setMinPrice('');
                    setMaxPrice('');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold"
                >
                  Price BC: {minPrice || '0'} - {maxPrice || '∞'} <X className="w-3 h-3" />
                </button>
              )}

              {localSearch && (
                <button
                  onClick={() => setLocalSearch('')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 font-bold"
                >
                  Search: &quot;{localSearch}&quot; <X className="w-3 h-3" />
                </button>
              )}

              <button
                onClick={clearAllFilters}
                className="text-[11px] font-bold text-rose-600 hover:underline ml-1"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* =================================================================
            1. MOBILE NATIVE iOS DIAMOND CARDS (md:hidden — All 10 Fields Visible!)
           ================================================================= */}
        <div className="md:hidden flex flex-col gap-3">
          {paginatedItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">
              No diamond specimens matched your criteria.
            </div>
          ) : (
            paginatedItems.map(item => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-3.5 shadow-xs space-y-2.5 ${
                  item.holdInfo ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200'
                }`}
              >
                {/* Top Row: TAG NO + BRANCH on Left, TAG PRICE BC on Right */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#065f46] shrink-0" />
                    <span className="font-mono font-extrabold text-sm text-[#0f172a] truncate">
                      {item.tagNo}
                    </span>
                    <Badge variant="emerald" size="sm">
                      {item.branch}
                    </Badge>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 font-mono font-extrabold text-xs text-emerald-800 shrink-0">
                    {formatUsd(item.tagPrice)}
                  </div>
                </div>

                {/* ITEM + DESCRIPTION */}
                <div>
                  <p className="text-sm font-bold text-slate-900 leading-snug">{item.item}</p>
                  {item.description && (
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{item.description}</p>
                  )}
                </div>

                {/* 4-Column Spec Strip: WEIGHT | SHAPE | CLARITY | COLOUR + CERT NO */}
                <div className="grid grid-cols-4 gap-1.5 bg-slate-50/90 border border-slate-200/80 rounded-xl p-2 text-center font-mono">
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400">Weight</span>
                    <span className="text-[11px] font-extrabold text-slate-900">
                      {formatNumber(item.carat, 2)} ct
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400">Shape</span>
                    <span className="text-[11px] font-bold text-slate-800 truncate block">
                      {item.shape}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400">Clarity</span>
                    <span className="text-[11px] font-extrabold text-slate-800">{item.clarity}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400">Colour</span>
                    <span className="text-[11px] font-extrabold text-[#065f46]">{item.colour}</span>
                  </div>
                </div>

                {item.certificateNo && (
                  <p className="text-[11px] font-mono text-slate-500">
                    Certificate No: <span className="font-semibold text-slate-700">{item.certificateNo}</span>
                  </p>
                )}

                {/* Bottom Action Row: Full-Width Hold & Transfer */}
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
                              acceptTransfer('diamond', item.id, currentUser?.name || item.transferInfo!.toBranch)
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-mono font-bold"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Accept
                          </button>
                        )}
                        <button
                          onClick={() => cancelTransfer('diamond', item.id, currentUser?.name || item.branch)}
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
                            category: 'diamond'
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
                            category: 'diamond'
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
            2. DESKTOP HIGH-DENSITY 10-COLUMN TABLE (hidden md:flex)
           ================================================================= */}
        <div className="hidden md:flex bg-white border border-slate-200 rounded-xl shadow-[0px_4px_24px_rgba(15,23,42,0.03)] overflow-hidden flex-col flex-1">
          <div className="overflow-x-auto custom-scrollbar w-full">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-mono sticky top-0 z-10">
                  <th className="px-3 py-3">TAG NO</th>
                  <th className="px-3 py-3">ITEM</th>
                  <th className="px-3 py-3">DESCRIPTION</th>
                  <th className="px-2.5 py-3">BRANCH</th>
                  <th className="px-3 py-3">CERTIFICATE NO</th>
                  <th className="px-2.5 py-3 text-right">WEIGHT</th>
                  <th className="px-2.5 py-3">SHAPE</th>
                  <th className="px-2.5 py-3 text-center">CLARITY</th>
                  <th className="px-2 py-3 text-center">COLOUR</th>
                  <th className="px-3 py-3 text-right bg-slate-100/60 font-bold text-emerald-900">
                    TAG PRICE BC
                  </th>
                  <th className="px-3 py-3 text-right">HOLD / STATUS</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs">
                {paginatedItems.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="px-6 py-12 text-center text-slate-400 font-sans">
                      No diamond specimens matched your criteria.
                    </td>
                  </tr>
                ) : (
                  paginatedItems.map(item => (
                    <tr
                      key={item.id}
                      className={`luxury-row transition-colors ${
                        item.holdInfo ? 'bg-amber-50/40 hover:bg-amber-50/70' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="px-3 py-3 font-mono font-bold text-[#0f172a]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#065f46]" />
                          {item.tagNo}
                        </div>
                      </td>

                      <td className="px-3 py-3 font-semibold text-slate-900 max-w-[140px] truncate">
                        {item.item}
                      </td>

                      <td className="px-3 py-3 text-slate-600 max-w-[150px] truncate font-sans">
                        {item.description}
                      </td>

                      <td className="px-2.5 py-3">
                        <Badge variant="emerald">{item.branch}</Badge>
                      </td>

                      <td className="px-3 py-3 font-mono text-slate-600 font-medium">
                        {item.certificateNo}
                      </td>

                      <td className="px-2.5 py-3 font-mono font-bold text-right text-slate-900">
                        {formatNumber(item.carat, 2)}{' '}
                        <span className="text-[10px] font-normal text-slate-400">ct</span>
                      </td>

                      <td className="px-2.5 py-3 font-medium text-slate-800">{item.shape}</td>

                      <td className="px-2.5 py-3 text-center font-mono font-bold text-slate-700">
                        <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px]">
                          {item.clarity}
                        </span>
                      </td>

                      <td className="px-2 py-3 text-center font-mono font-bold text-[#065f46]">
                        {item.colour}
                      </td>

                      <td className="px-3 py-3 font-mono font-bold text-right text-emerald-800 bg-emerald-50/20">
                        <span className="px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs shadow-xs">
                          {formatUsd(item.tagPrice)}
                        </span>
                      </td>

                      <td className="px-3 py-3 text-right">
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
                                  acceptTransfer('diamond', item.id, currentUser?.name || item.transferInfo!.toBranch)
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-mono font-bold shadow-xs transition-all cursor-pointer"
                              >
                                <Check className="w-3 h-3" />
                                Accept ({item.transferInfo.toBranch})
                              </button>
                            )}
                            <button
                              onClick={() => cancelTransfer('diamond', item.id, currentUser?.name || item.branch)}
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
                                  category: 'diamond'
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
                                  category: 'diamond'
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

        {/* Clean Responsive Pagination Footer */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 sm:px-6 py-3 flex justify-between items-center gap-2">
          <span className="text-[11px] sm:text-xs text-slate-500 font-mono">
            Showing {filteredDiamonds.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}–
            {Math.min(currentPage * itemsPerPage, filteredDiamonds.length)} of {filteredDiamonds.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="p-1.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-colors text-slate-600 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-800">
              {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="p-1.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-colors text-slate-600 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <BulkUploadModal
        isOpen={isBulkUploadOpen}
        onClose={() => setIsBulkUploadOpen(false)}
        targetCategory="diamond"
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
