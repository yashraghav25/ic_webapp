"use client";

import { useState, useMemo, useEffect } from "react";
import { LeaderboardEntry } from "../types";
import LeaderboardFilters, { SortOrder } from "./LeaderboardFilters";
import LeaderboardTable from "./LeaderboardTable";

export default function LeaderboardClient() {
  const [data, setData] = useState<LeaderboardEntry[]>([]);
  const [selectedCollege, setSelectedCollege] = useState<string>("");
  const [minRank, setMinRank] = useState<number>(1);
  const [maxRank, setMaxRank] = useState<number>(1);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState(true);
  
  const itemsPerPage = 15;

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/leaderboard-data.json");
        const json = await response.json();
        setData(json);
        setMaxRank(json.length);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching leaderboard data:", error);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const totalParticipants = data.length;
  
  // Extract unique colleges
  const colleges = useMemo(() => {
    const list = Array.from(new Set(data.map(d => d.Institute)));
    return list.sort();
  }, [data]);

  // Filter and Sort Data
  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Filter by College
    if (selectedCollege) {
      result = result.filter(d => d.Institute === selectedCollege);
    }

    // Filter by Rank
    result = result.filter(d => d.Rank >= minRank && d.Rank <= maxRank);

    // Sort
    if (sortOrder === "asc") {
      result.sort((a, b) => a.Rank - b.Rank); // Top to bottom (1, 2, 3...)
    } else {
      result.sort((a, b) => b.Rank - a.Rank); // Bottom to top (...3, 2, 1)
    }

    return result;
  }, [data, selectedCollege, minRank, maxRank, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
  
  const currentData = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedData.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredAndSortedData, currentPage]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCollege, minRank, maxRank, sortOrder]);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center py-20">
        <div className="text-white font-switzer text-xl animate-pulse uppercase tracking-widest">Loading Leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1360px] mx-auto px-6 md:px-12 py-8 flex flex-col gap-6">
      <LeaderboardFilters 
        colleges={colleges}
        selectedCollege={selectedCollege}
        setSelectedCollege={setSelectedCollege}
        minRank={minRank}
        maxRank={maxRank}
        setMinRank={setMinRank}
        setMaxRank={setMaxRank}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        totalParticipants={totalParticipants}
      />
      
      <LeaderboardTable 
        data={currentData}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
