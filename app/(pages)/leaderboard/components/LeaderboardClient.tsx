"use client";

import { useState, useMemo, useEffect } from "react";
import { LeaderboardEntry } from "../types";
import LeaderboardTable from "./LeaderboardTable";

export default function LeaderboardClient() {
  const [data, setData] = useState<LeaderboardEntry[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState(true);
  
  const itemsPerPage = 15;

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/leaderboard-data.json");
        const json = await response.json();
        setData(json);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching leaderboard data:", error);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);
  
  const currentData = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return data.slice(startIdx, startIdx + itemsPerPage);
  }, [data, currentPage]);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center py-20">
        <div className="text-white font-switzer text-xl animate-pulse uppercase tracking-widest">Loading Leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1360px] mx-auto px-6 md:px-12 py-8 flex flex-col gap-6">
      <div className="w-full flex flex-col font-switzer">
        <div className="flex items-center">
          <h2 className="font-parabolica text-[#F33F3F] text-3xl uppercase tracking-tighter m-0 pb-2">
            SEASON 1
          </h2>
        </div>
      </div>
      
      <LeaderboardTable 
        data={currentData}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
