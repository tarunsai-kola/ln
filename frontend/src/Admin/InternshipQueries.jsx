import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import API from "../API";
import toast, { Toaster } from "react-hot-toast";
import {
  Briefcase,
  Search,
  Phone,
  Calendar,
  Clock,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Users,
} from "lucide-react";

const PAGE_SIZE = 30;

const InternshipQueries = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [daysFilter, setDaysFilter] = useState("");

  const fetchInternshipQueries = useCallback(async (targetPage = 1, search = searchTerm, days = daysFilter) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: String(targetPage),
        limit: String(PAGE_SIZE),
      });
      if (search.trim()) params.set("search", search.trim());
      if (days) params.set("days", String(days));

      const response = await axios.get(`${API}/api/internship/queries?${params.toString()}`, {
        withCredentials: true,
      });

      if (response.data?.success) {
        setQueries(response.data.data || []);
        setPagination(
          response.data.pagination || {
            total: 0,
            page: targetPage,
            limit: PAGE_SIZE,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false,
          }
        );
      }
    } catch (error) {
      console.error("Failed to fetch internship queries:", error);
      toast.error(error.response?.data?.message || "Failed to load internship queries");
    } finally {
      setLoading(false);
    }
  }, [searchTerm, daysFilter]);

  useEffect(() => {
    fetchInternshipQueries(page, searchTerm, daysFilter);
  }, [page, searchTerm, daysFilter, fetchInternshipQueries]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchTerm(searchInput);
  };

  const handleDaysFilterChange = (val) => {
    setPage(1);
    setDaysFilter(val);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(
        `${API}/api/internship/queries/${id}/status`,
        { status: newStatus },
        { withCredentials: true }
      );
      toast.success("Status updated");
      setQueries((prev) =>
        prev.map((q) => (q._id === id ? { ...q, status: newStatus } : q))
      );
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this internship query?")) return;
    try {
      await axios.delete(`${API}/api/internship/queries/${id}`, {
        withCredentials: true,
      });
      toast.success("Internship query deleted");
      fetchInternshipQueries(page, searchTerm, daysFilter);
    } catch (error) {
      toast.error("Failed to delete query");
    }
  };

  const formatDuration = (val) => {
    if (val === 15 || val === "15") return "15 Days";
    if (val === 30 || val === "30") return "30 Days";
    if (val === 45 || val === "45") return "2-3 Months";
    return String(val || "");
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Enrolled":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Contacted":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Not Interested":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  const startRecord = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const endRecord = Math.min(pagination.page * pagination.limit, pagination.total);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans pt-[90px] lg:ml-[265px] p-6">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center border border-indigo-100">
                <Briefcase size={24} className="text-indigo-600" />
              </div>
              Internship Queries
            </h1>
            <p className="text-slate-500 font-medium mt-1 ml-1">
              View all submitted internship inquiries with server-side pagination (30 per page).
            </p>
          </div>

          <button
            onClick={() => fetchInternshipQueries(page, searchTerm, daysFilter)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-all self-start md:self-auto cursor-pointer"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Filters & Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (e.target.value === "") {
                    setPage(1);
                    setSearchTerm("");
                  }
                }}
                placeholder="Search by candidate name or phone number..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
              Duration:
            </span>
            {[
              { label: "All", val: "" },
              { label: "15 Days", val: "15 Days" },
              { label: "30 Days", val: "30 Days" },
              { label: "2-3 Months", val: "2-3 Months" },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleDaysFilterChange(opt.val)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  daysFilter === opt.val
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2.5">
              <Users size={18} className="text-indigo-600" />
              <span className="font-black text-slate-800 text-sm">Submitted Applications</span>
            </div>
            <span className="bg-white px-3 py-1 rounded-full border border-slate-200 text-xs font-bold text-slate-600">
              {pagination.total} Total • Showing {startRecord}–{endRecord}
            </span>
          </div>

          <div className="p-4 sm:p-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="mt-4 text-sm font-bold text-slate-400">Loading internship queries...</p>
              </div>
            ) : queries.length === 0 ? (
              <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <Briefcase size={42} className="mx-auto text-slate-300 mb-3" />
                <h3 className="text-base font-bold text-slate-700">No Internship Queries Found</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Submitted entries from the website Internship form will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400">#</th>
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400">Name</th>
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400">Phone Number</th>
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400">Duration</th>
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400">Submitted At</th>
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400">Status</th>
                      <th className="pb-3.5 px-3 font-black text-xs uppercase tracking-widest text-slate-400 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {queries.map((item, idx) => {
                      const serial = (pagination.page - 1) * pagination.limit + idx + 1;
                      return (
                        <tr key={item._id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-3 font-bold text-slate-400">
                            #{String(serial).padStart(2, "0")}
                          </td>
                          <td className="py-3.5 px-3 font-bold text-slate-800">{item.name}</td>
                          <td className="py-3.5 px-3">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                              <Phone size={13} className="text-indigo-500" />
                              {item.number}
                            </span>
                          </td>
                          <td className="py-3.5 px-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-indigo-50 text-indigo-700 border border-indigo-200">
                              <Calendar size={12} />
                              {formatDuration(item.days)}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-xs text-slate-500 font-medium">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock size={12} className="text-slate-400" />
                              {item.createdAt
                                ? new Date(item.createdAt).toLocaleString("en-IN")
                                : "N/A"}
                            </span>
                          </td>
                          <td className="py-3.5 px-3">
                            <select
                              value={item.status || "Pending"}
                              onChange={(e) => handleStatusChange(item._id, e.target.value)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border outline-none cursor-pointer ${getStatusBadge(
                                item.status
                              )}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Enrolled">Enrolled</option>
                              <option value="Not Interested">Not Interested</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleDelete(item._id)}
                              className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Server-Side Pagination Controls (30 per page) */}
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs font-bold text-slate-500">
              Page {pagination.page} of {pagination.totalPages} • {pagination.limit} per page •{" "}
              {pagination.total} total records
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={!pagination.hasPrevPage || loading}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft size={14} /> Prev
              </button>

              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                .filter(
                  (p) =>
                    p === 1 ||
                    p === pagination.totalPages ||
                    Math.abs(p - pagination.page) <= 2
                )
                .map((p, idx, arr) => {
                  const prev = arr[idx - 1];
                  return (
                    <React.Fragment key={p}>
                      {prev && p - prev > 1 && (
                        <span className="px-1.5 text-slate-400 text-xs">...</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setPage(p)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-black border transition-all cursor-pointer ${
                          pagination.page === p
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                type="button"
                disabled={!pagination.hasNextPage || loading}
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipQueries;
