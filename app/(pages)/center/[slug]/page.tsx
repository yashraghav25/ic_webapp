"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { Loader2, Download, ChevronLeft, ChevronRight } from "lucide-react";

interface CentreData {
  instituteName: string;
  slug: string;
  coordinatorName: string;
  coordinatorEmail: string;
}

interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
  institute: string;
  branch: string;
  yearOfStudy: string;
  track1: string;
  track2: string;
  track3: string;
}

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function CentreDashboard() {
  const params = useParams();
  const [centre, setCentre] = useState<CentreData | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const slug = params?.slug as string;

  const fetchDashboardData = useCallback(async (page: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/center/${slug}?page=${page}&limit=100`);
      if (!res.ok) {
        if (res.status === 404) {
          setError("Invalid centre link");
        } else {
          setError("Failed to fetch dashboard data");
        }
        setLoading(false);
        return;
      }

      const data = await res.json();
      setCentre(data.centre);
      setRegistrations(data.registrations);
      setPagination(data.pagination);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("An error occurred while fetching data.");
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    fetchDashboardData(currentPage);
  }, [slug, currentPage, fetchDashboardData]);

  const handleExport = () => {
    window.location.href = `/api/center/${slug}?export=true`;
  };

  const handlePageChange = (newPage: number) => {
    if (pagination && newPage >= 1 && newPage <= pagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

  if (loading && registrations.length === 0) {
    return (
      <div className="w-full min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#F33F3F] w-12 h-12" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center p-8">
        <h1 className="font-parabolica text-[#F33F3F] text-4xl mb-4 font-normal tracking-wide uppercase">Error</h1>
        <p className="font-switzer text-[#DEDEDE] text-xl">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] p-6 md:p-12 lg:p-24 pb-32 relative flex flex-col items-center pt-24 text-[#DEDEDE]">
      <div className="max-w-6xl w-full flex flex-col gap-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#333] pb-10">
          <div className="flex flex-col gap-4">
            <h1 className="font-parabolica text-[#DEDEDE] text-4xl md:text-5xl lg:text-6xl font-normal leading-none tracking-[0.05rem] md:tracking-[0.175rem] uppercase">
              Integral Cup <br/><span className="text-[#F33F3F]">Centre Dashboard</span>
            </h1>
            <h2 className="font-switzer text-[#DEDEDE] text-xl md:text-2xl font-semibold leading-10 tracking-[-0.04rem] uppercase">
              Centre: {centre?.instituteName}
            </h2>
          </div>
          
          <div className="flex flex-col items-end gap-4 min-w-[200px]">
             {/* Stats Card */}
            <div className="bg-[#1D1D21] border border-[#333] p-8 flex flex-col items-center w-full justify-center">
              <span className="font-parabolica text-[#DEDEDE] text-5xl md:text-7xl font-normal leading-none tracking-[-0.06rem]">
                {pagination?.total || 0}
              </span>
              <span className="font-switzer text-[#F33F3F] text-sm font-semibold uppercase mt-4 tracking-wider">
                Total Registrations
              </span>
            </div>
          </div>
        </div>

        {/* Actions & Table */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <h3 className="font-switzer text-[#DEDEDE] text-2xl font-semibold uppercase tracking-[-0.04rem]">
              Registrations
            </h3>
            <button 
              onClick={handleExport}
              disabled={pagination?.total === 0}
              className="px-8 py-3 bg-[#F33F3F] text-white font-switzer font-semibold uppercase text-sm flex items-center gap-2 hover:bg-[#D32F2F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-none cursor-pointer tracking-wider"
            >
              <Download className="w-4 h-4" />
              Download Excel
            </button>
          </div>

          <div className="w-full overflow-x-auto border border-[#333] bg-[#151618]">
            <table className="w-full text-left font-switzer border-collapse min-w-[800px]">
              <thead className="bg-[#1D1D21] border-b border-[#333]">
                <tr>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Name</th>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Email</th>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Phone</th>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Institute</th>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Track 1</th>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Track 2</th>
                  <th className="p-5 text-[#C4C4C4] font-semibold text-sm uppercase tracking-[0.0175rem]">Track 3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333]">
                {loading ? (
                   <tr>
                     <td colSpan={7} className="p-10 text-center">
                       <Loader2 className="animate-spin text-[#F33F3F] w-8 h-8 mx-auto" />
                     </td>
                   </tr>
                ) : registrations.length > 0 ? (
                  registrations.map((reg: any, idx: number) => (
                    <tr key={reg.id || idx} className="hover:bg-[#1D1D21] transition-colors">
                      <td className="p-5 text-[#DEDEDE] tracking-[0.0175rem]">{reg.fullName}</td>
                      <td className="p-5 text-[#A0A0A0] tracking-[0.0175rem]">{reg.email}</td>
                      <td className="p-5 text-[#A0A0A0] tracking-[0.0175rem]">{reg.phone}</td>
                      <td className="p-5 text-[#A0A0A0] tracking-[0.0175rem]">{reg.institute}</td>
                      <td className="p-5 text-[#A0A0A0] tracking-[0.0175rem]">{reg.track1 || '-'}</td>
                      <td className="p-5 text-[#A0A0A0] tracking-[0.0175rem]">{reg.track2 || '-'}</td>
                      <td className="p-5 text-[#A0A0A0] tracking-[0.0175rem]">{reg.track3 || '-'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-10 text-center text-[#A0A0A0] text-lg tracking-[0.0175rem]">
                      No registrations found for this centre yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 border border-[#333] bg-[#1D1D21] text-[#DEDEDE] disabled:opacity-50 hover:bg-[#333] transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="font-switzer text-[#DEDEDE]">
                Page {currentPage} of {pagination.totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === pagination.totalPages}
                className="p-2 border border-[#333] bg-[#1D1D21] text-[#DEDEDE] disabled:opacity-50 hover:bg-[#333] transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
