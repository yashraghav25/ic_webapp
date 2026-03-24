"use client";

import { LeaderboardEntry } from "../types";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface LeaderboardTableProps {
  data: LeaderboardEntry[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function LeaderboardTable({
  data,
  currentPage,
  totalPages,
  onPageChange,
}: LeaderboardTableProps) {
  
  // Generating page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    let start = Math.max(1, currentPage - 1);
    let end = Math.min(totalPages, start + 3);
    
    if (end - start < 3) {
      start = Math.max(1, end - 3);
    }
    
    for (let i = start; i <= end; i++) {
       // Just showing max 4 numbers at a time as per design approx
      if(pages.length < 4) pages.push(i);
    }
    return pages;
  };

  return (
    <div className="w-full flex flex-col pt-8 pb-16 font-switzer">
      <div className="w-full overflow-x-auto border border-[#222]">
        <table className="w-full min-w-[900px] text-left border-collapse">
          <thead>
            <tr className="bg-[#EAEAEA] text-[#151618] text-xs font-bold uppercase tracking-wider">
              <th className="p-4 w-20 border-r border-[#ccc]">RANK</th>
              <th className="p-4 w-48 border-r border-[#ccc]">NAME</th>
              <th className="p-4 border-r border-[#ccc]">COLLEGE NAME</th>
              <th className="p-4 w-24 text-center border-r border-[#ccc]">TRACK 1</th>
              <th className="p-4 w-24 text-center border-r border-[#ccc]">TRACK 2</th>
              <th className="p-4 w-24 text-center border-r border-[#ccc]">TRACK 3</th>
              <th className="p-4 w-24 text-center border-r border-[#ccc]">TRACK 4</th>
              <th className="p-4 w-32 text-center">FINAL SCORE</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, idx) => (
                <tr 
                  key={row.id} 
                  className={`text-[#DEDEDE] text-sm uppercase tracking-wide border-b border-[#222] ${
                    idx % 2 === 0 ? "bg-[#1A1A1D]" : "bg-[#151618]"
                  } hover:bg-[#222] transition-colors`}
                >
                  <td className="p-4 font-semibold">{row.rank}</td>
                  <td className="p-4 font-semibold text-white">{row.name}</td>
                  <td className="p-4 text-[#c4c4c4]">{row.collegeName}</td>
                  <td className="p-4 text-center">{row.track1 || "-"}</td>
                  <td className="p-4 text-center">{row.track2 || "-"}</td>
                  <td className="p-4 text-center">{row.track3 || "-"}</td>
                  <td className="p-4 text-center">{row.track4 || "-"}</td>
                  <td className="p-4 text-center font-bold text-white">{row.finalScore}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="p-8 text-center text-[#c4c4c4]">
                  No results found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 text-[#DEDEDE] disabled:opacity-30 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          
          {getPageNumbers().map(pageNum => (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`w-10 h-10 flex items-center justify-center text-sm font-semibold border transition-all ${
                currentPage === pageNum 
                  ? "bg-[#F33F3F] text-white border-[#F33F3F]" 
                  : "bg-transparent text-[#c4c4c4] border-[#333] hover:border-[#666] hover:text-white"
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 text-[#DEDEDE] disabled:opacity-30 hover:text-white transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
