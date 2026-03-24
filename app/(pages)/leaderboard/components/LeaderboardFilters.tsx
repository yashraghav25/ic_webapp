"use client";

import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";

export type SortOrder = "asc" | "desc";

interface LeaderboardFiltersProps {
  colleges: string[];
  selectedCollege: string;
  setSelectedCollege: (college: string) => void;
  minRank: number;
  maxRank: number;
  setMinRank: (rank: number) => void;
  setMaxRank: (rank: number) => void;
  sortOrder: SortOrder;
  setSortOrder: (order: SortOrder) => void;
  totalParticipants: number;
}

export default function LeaderboardFilters({
  colleges,
  selectedCollege,
  setSelectedCollege,
  minRank,
  maxRank,
  setMinRank,
  setMaxRank,
  sortOrder,
  setSortOrder,
  totalParticipants,
}: LeaderboardFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="w-full flex flex-col gap-4 font-switzer">
      {/* Top Bar: Season title, Filters Toggle, Sort By */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <h2 className="font-parabolica text-[#F33F3F] text-3xl uppercase tracking-tighter m-0">
            SEASON 1
          </h2>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 border border-[#333] px-6 py-2 text-[#DEDEDE] text-sm font-semibold uppercase hover:bg-[#1A1A1A] transition-colors"
          >
            FILTERS
            <Menu size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#c4c4c4] text-xs font-semibold uppercase">SORT BY:</span>
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="appearance-none bg-transparent text-[#DEDEDE] text-sm font-semibold pr-8 outline-none cursor-pointer"
            >
              <option value="asc" className="bg-[#151618]">Top to Bottom</option>
              <option value="desc" className="bg-[#151618]">Bottom to Top</option>
            </select>
            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#DEDEDE] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Expandable Filter Area */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#151618] border border-[#222] p-6 mt-2">
          {/* Select College */}
          <div className="flex items-center gap-4">
            <span className="text-[#DEDEDE] text-xs font-bold uppercase whitespace-nowrap">
              SELECT COLLEGE:
            </span>
            <div className="relative w-full max-w-[300px]">
              <select
                value={selectedCollege}
                onChange={(e) => setSelectedCollege(e.target.value)}
                className="w-full appearance-none bg-[#0F0F0F] text-[#c4c4c4] border border-[#333] px-4 py-2 text-sm outline-none cursor-pointer"
              >
                <option value="">NO COLLEGE SELECTED YET</option>
                {colleges.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#c4c4c4] pointer-events-none" />
            </div>
          </div>

          {/* Select Rank */}
          <div className="flex items-center gap-4">
            <span className="text-[#DEDEDE] text-xs font-bold uppercase whitespace-nowrap">
              SELECT RANK:
            </span>
            <div className="flex items-center gap-2 w-full max-w-[400px]">
              <input 
                type="number" 
                value={minRank} 
                onChange={(e) => setMinRank(Number(e.target.value))}
                className="bg-[#0F0F0F] text-[#c4c4c4] border border-[#333] w-16 px-2 py-1 text-center text-sm outline-none"
                min={1}
                max={maxRank - 1}
              />
              <div className="flex-1 h-[2px] bg-[#333] relative">
                 <div className="absolute top-0 left-0 h-full bg-[#F33F3F]" style={{
                   left: `${(minRank / totalParticipants) * 100}%`,
                   right: `${100 - (maxRank / totalParticipants) * 100}%`
                 }} />
              </div>
              <input 
                type="number" 
                value={maxRank} 
                onChange={(e) => setMaxRank(Number(e.target.value))}
                className="bg-[#0F0F0F] text-[#c4c4c4] border border-[#333] w-16 px-2 py-1 text-center text-sm outline-none bg-[#F33F3F]/20 text-[#F33F3F] border-[#F33F3F]"
                min={minRank + 1}
                max={totalParticipants}
              />
              <span className="text-[#c4c4c4] text-xs border border-[#333] px-2 py-1 ml-2">{totalParticipants}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
