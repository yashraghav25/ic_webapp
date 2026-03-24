"use client";

import { useState, useMemo, useEffect } from "react";
import { LeaderboardEntry } from "../types";
import LeaderboardFilters, { SortOrder } from "./LeaderboardFilters";
import LeaderboardTable from "./LeaderboardTable";

// Temporary dummy data until Excel parsing is implemented
const DUMMY_DATA: LeaderboardEntry[] = Array.from({ length: 250 }).map((_, i) => ({
  id: `entry-${i}`,
  rank: i + 1,
  name: `Participant Name ${i + 1}`,
  collegeName: i % 3 === 0 ? "IIT Bombay" : i % 3 === 1 ? "IIT Delhi" : "NIT Trichy",
  track1: i % 4 !== 0 ? `Track ${i % 4}` : null,
  track2: i % 2 === 0 ? `Track 2` : null,
  track3: i % 5 !== 0 ? `Track 3` : null,
  track4: i % 7 !== 0 ? `Track 4` : null,
  finalScore: 1000 - i * 3,
}));

export default function LeaderboardClient() {
  const [data, setData] = useState<LeaderboardEntry[]>([]);
  const [selectedCollege, setSelectedCollege] = useState<string>("");
  const [minRank, setMinRank] = useState<number>(1);
  const [maxRank, setMaxRank] = useState<number>(250);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  const itemsPerPage = 15;

  useEffect(() => {
    // In the future, this will be loaded from the parsed Excel file
    setData(DUMMY_DATA);
    setMaxRank(DUMMY_DATA.length);
  }, []);

  const totalParticipants = data.length;
  
  // Extract unique colleges
  const colleges = useMemo(() => {
    const list = Array.from(new Set(data.map(d => d.collegeName)));
    return list.sort();
  }, [data]);

  // Filter and Sort Data
  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Filter by College
    if (selectedCollege) {
      result = result.filter(d => d.collegeName === selectedCollege);
    }

    // Filter by Rank (assuming rank is the original rank)
    result = result.filter(d => d.rank >= minRank && d.rank <= maxRank);

    // Sort
    if (sortOrder === "asc") {
      result.sort((a, b) => a.rank - b.rank); // Top to bottom (1, 2, 3...)
    } else {
      result.sort((a, b) => b.rank - a.rank); // Bottom to top (...3, 2, 1)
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
