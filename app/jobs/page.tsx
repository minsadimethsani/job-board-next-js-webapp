"use client";

import { useState, useEffect, useCallback } from "react";
import JobCard from "@/components/JobCard";
import JobCardSkeleton from "@/components/JobCardSkeleton";
import { Job } from "@/data/jobs";

const ITEMS_PER_PAGE = 5;

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [workplaceFilter, setWorkplaceFilter] = useState("");
  
  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    location: "",
    type: "",
    workplace: ""
  });
  
  const [currentPage, setCurrentPage] = useState(1);
  
  // Data states
  const [jobs, setJobs] = useState<Job[]>([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  
  // Filter options states
  const [locations, setLocations] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [workplaces, setWorkplaces] = useState<string[]>([]);

  // Fetch filter options on mount
  useEffect(() => {
    async function fetchFilters() {
      try {
        const res = await fetch("/api/jobs/filters");
        const data = await res.json();
        setLocations(data.locations || []);
        setTypes(data.types || []);
        setWorkplaces(data.workplaces || []);
      } catch (error) {
        console.error("Failed to fetch filters", error);
      }
    }
    fetchFilters();
  }, []);

  // Fetch jobs when applied filters or page changes
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: ITEMS_PER_PAGE.toString(),
      });
      
      if (appliedFilters.search) params.append("search", appliedFilters.search);
      if (appliedFilters.location) params.append("location", appliedFilters.location);
      if (appliedFilters.type) params.append("type", appliedFilters.type);
      if (appliedFilters.workplace) params.append("workplace", appliedFilters.workplace);

      const res = await fetch(`/api/jobs?${params.toString()}`);
      const data = await res.json();
      
      setJobs(data.jobs || []);
      setTotalJobs(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, currentPage]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleSearch = () => {
    setAppliedFilters({
      search: searchTerm,
      location: locationFilter,
      type: typeFilter,
      workplace: workplaceFilter
    });
    setCurrentPage(1);
  };

  const handleClear = () => {
    setSearchTerm("");
    setLocationFilter("");
    setTypeFilter("");
    setWorkplaceFilter("");
    setAppliedFilters({
      search: "",
      location: "",
      type: "",
      workplace: ""
    });
    setCurrentPage(1);
  };

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Find Your Dream Role</h1>
          <p className="text-lg text-slate-600 font-medium">Search through hundreds of software engineering internships and junior roles.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm sticky top-24 space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Search</label>
                <input 
                  type="text" 
                  placeholder="Job title or company..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm text-black font-medium" 
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
                <select 
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer text-sm text-black font-medium"
                >
                  <option value="">All Locations</option>
                  {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Workplace Type</label>
                <select 
                  value={workplaceFilter}
                  onChange={(e) => setWorkplaceFilter(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer text-sm text-black font-medium"
                >
                  <option value="">All Types</option>
                  {workplaces.map(w => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Job Type</label>
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer text-sm text-black font-medium"
                >
                  <option value="">All Job Types</option>
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button 
                  onClick={handleSearch}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-blue-500/20"
                >
                  Apply Filters
                </button>
                <button 
                  onClick={handleClear}
                  className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>

          {/* Job List Area */}
          <div className="flex-1">
            {loading ? (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {[...Array(5)].map((_, i) => (
                    <JobCardSkeleton key={i} />
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4 text-sm font-bold text-slate-500">
                  Showing {totalJobs} {totalJobs === 1 ? 'job' : 'jobs'}
                </div>

                {jobs.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">🔍</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No jobs found</h3>
                    <p className="text-slate-600">Try adjusting your search or filters to find what you're looking for.</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="divide-y divide-slate-100">
                      {jobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                      ))}
                    </div>
                    
                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                      <div className="p-6 sm:p-8 border-t border-slate-200 bg-slate-50/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-slate-600 font-medium">
                          Showing <span className="font-bold text-slate-900">{startIndex + 1}</span> to <span className="font-bold text-slate-900">{Math.min(startIndex + ITEMS_PER_PAGE, totalJobs)}</span>
                        </p>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                          >
                            Prev
                          </button>
                          <span className="text-sm font-bold text-slate-900 px-2">{currentPage} / {totalPages}</span>
                          <button 
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
