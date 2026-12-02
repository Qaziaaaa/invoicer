"use client";

import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { dashboardStyles } from '@/assets/dummyStyles';
import { useAuth } from "@/context/AuthContext";
import KpiCard from '@/components/KpiCard';
import StatusBadge from '@/components/StatusBadge';
import {
  Sparkles,
  Plus,
  ArrowRight,
  Clock,
  FileText,
  Building2,
  Search,
  Eye,
  RefreshCw,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  Wallet
} from "lucide-react";

const API_BASE_URL = 'http://localhost:4000';

/* normalize client object */
function normalizeClient(raw) {
  if (!raw) return { name: "", email: "", address: "", phone: "" };
  if (typeof raw === "string")
    return { name: raw, email: "", address: "", phone: "" };
  if (typeof raw === "object") {
    return {
      name: raw.name ?? raw.company ?? raw.client ?? "",
      email: raw.email ?? raw.emailAddress ?? "",
      address: raw.address ?? "",
      phone: raw.phone ?? raw.contact ?? "",
    };
  }
  return { name: "", email: "", address: "", phone: "" };
}

function currencyFmt(amount = 0, currency = "USD") {
  try {
    const n = Number(amount || 0);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `${currency} ${amount}`;
  }
}

function capitalize(s) {
  if (!s) return s;
  return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}

function formatDate(dateInput) {
  if (!dateInput) return "—";
  const d = dateInput instanceof Date ? dateInput : new Date(String(dateInput));
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const Dashboard = () => {
  const router = useRouter();
  const { getToken, isSignedIn, user } = useAuth();

  const obtainToken = useCallback(async () => {
    if (typeof getToken !== "function") return null;
    try {
      let token = await getToken({ template: "default" }).catch(() => null);
      if (!token) {
        token = await getToken({ forceRefresh: true }).catch(() => null);
      }
      return token;
    } catch {
      return null;
    }
  }, [getToken]);

  const [storedInvoices, setStoredInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [businessProfile, setBusinessProfile] = useState(null);
  const [tableFilter, setTableFilter] = useState("all"); // 'all' | 'paid' | 'pending'
  const [searchQuery, setSearchQuery] = useState("");

  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const token = await obtainToken();
      const headers = { Accept: "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`${API_BASE_URL}/api/invoices`, { method: "GET", headers });
      const json = await res.json().catch(() => null);

      if (res.status === 401) {
        setError("Unauthorized. Please sign in.");
        setStoredInvoices([]);
        return;
      }

      if (!res.ok) {
        throw new Error(json?.message || `Failed (${res.status})`);
      }

      const raw = json?.data || [];

      const mapped = (Array.isArray(raw) ? raw : []).map((inv) => {
        const amountVal = Number(inv?.total ?? inv?.amount ?? 0);
        const currency = (inv?.currency || "USD").toUpperCase();

        return {
          ...inv,
          id: inv?.invoiceNumber || inv?._id || String(inv?._id || ""),
          client: normalizeClient(inv?.client),
          amount: amountVal,
          currency,
          status:
            typeof inv?.status === "string"
              ? capitalize(inv.status)
              : inv?.status || "Draft",
        };
      });

      setStoredInvoices(mapped);
    } catch (err) {
      console.error("Failed to fetch invoices:", err);
      setError(err?.message || "Failed to load invoices");
      setStoredInvoices([]);
    } finally {
      setLoading(false);
    }
  }, [obtainToken]);

  const fetchBusinessProfile = useCallback(async () => {
    try {
      const token = await obtainToken();
      if (!token) return;

      const res = await fetch(`${API_BASE_URL}/api/businessProfile/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!res.ok) return;

      const json = await res.json().catch(() => null);
      if (json?.data) setBusinessProfile(json.data);
    } catch (err) {
      console.warn("Failed to fetch business profile:", err);
    }
  }, [obtainToken]);

  useEffect(() => {
    fetchInvoices();
    fetchBusinessProfile();

    function onStorage(e) {
      if (e.key === "invoices_v1") fetchInvoices();
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [fetchInvoices, fetchBusinessProfile, isSignedIn]);

  const kpis = useMemo(() => {
    const totalInvoices = storedInvoices.length;
    const paidInvoices = storedInvoices.filter(inv => inv.status === "Paid");
    const totalPaid = paidInvoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
    const totalUnpaid = storedInvoices
      .filter(inv => inv.status !== "Paid")
      .reduce((sum, inv) => sum + (inv.amount || 0), 0);
    const paidCount = paidInvoices.length;
    const pendingCount = totalInvoices - paidCount;
    const paidPercentage = totalInvoices > 0 ? (paidCount / totalInvoices) * 100 : 0;
    const avgInvoice = totalInvoices > 0 ? (totalPaid + totalUnpaid) / totalInvoices : 0;

    return { totalInvoices, totalPaid, totalUnpaid, paidCount, pendingCount, paidPercentage, avgInvoice };
  }, [storedInvoices]);

  const filteredInvoices = useMemo(() => {
    return storedInvoices.filter((inv) => {
      // Filter status
      if (tableFilter === "paid" && inv.status !== "Paid") return false;
      if (tableFilter === "pending" && inv.status === "Paid") return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const clientName = (inv.client?.name || "").toLowerCase();
        const id = String(inv.id || "").toLowerCase();
        return clientName.includes(q) || id.includes(q);
      }

      return true;
    });
  }, [storedInvoices, tableFilter, searchQuery]);

  const recent = useMemo(() => filteredInvoices.slice(0, 6), [filteredInvoices]);

  function getClientName(inv) {
    return inv?.client?.name || "Unnamed Client";
  }

  function getClientInitial(inv) {
    const name = getClientName(inv);
    return name ? name.charAt(0).toUpperCase() : "?";
  }

  function openInvoice(inv) {
    if (!inv?.id) return;
    router.push(`/app/invoices/${inv.id}`);
  }

  const firstName = user?.name ? user.name.split(" ")[0] : "Founder";

  return (
    <div className={dashboardStyles.pageContainer}>
      {/* Top Header */}
      <div className={dashboardStyles.headerContainer}>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ff4c00]/10 text-[#ff7a45] border border-[#ff4c00]/25">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4c00] animate-pulse"></span>
              Invoicer Financial Core
            </span>
            {businessProfile?.businessName && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs text-zinc-400 bg-white/5 border border-white/10">
                <Building2 className="w-3 h-3 text-[#ff7a45]" />
                {businessProfile.businessName}
              </span>
            )}
          </div>
          <h1 className={dashboardStyles.headerTitle}>
            <span>Financial Overview</span>
            <span className="text-sm font-normal text-zinc-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full hidden sm:inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Live Sync
            </span>
          </h1>
          <p className={dashboardStyles.headerSubtitle}>
            Monitor real-time cash flow, pending client settlements, and automated invoice collections.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/app/invoices")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#ff4c00]/30 bg-[#ff4c00]/10 text-white hover:bg-[#ff4c00]/20 hover:border-[#ff4c00]/50 transition-all duration-200 text-sm font-medium shadow-sm group"
          >
            <Sparkles className="w-4 h-4 text-[#ff7a45] group-hover:scale-110 transition-transform" />
            <span>AI Invoicing</span>
          </button>

          <button
            onClick={() => router.push("/app/create-invoice")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white text-sm font-semibold shadow-lg shadow-[#ff4c00]/25 transform hover:scale-[1.02] transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>New Invoice</span>
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            onClick={fetchInvoices}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-xs font-semibold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className={dashboardStyles.kpiGrid}>
        <KpiCard
          title="Total Invoices"
          value={kpis.totalInvoices}
          hint={`${kpis.paidCount} paid • ${kpis.pendingCount} pending`}
          iconType="document"
          trend={8.5}
        />
        <KpiCard
          title="Revenue Collected"
          value={currencyFmt(kpis.totalPaid, "USD")}
          hint={`${kpis.paidPercentage.toFixed(0)}% collection efficiency`}
          iconType="revenue"
          trend={12.4}
        />
        <KpiCard
          title="Outstanding Balance"
          value={currencyFmt(kpis.totalUnpaid, "USD")}
          hint={`${kpis.pendingCount} awaiting settlement`}
          iconType="clock"
          trend={-3.2}
        />
        <KpiCard
          title="Average Invoice"
          value={currencyFmt(kpis.avgInvoice, "USD")}
          hint={`Across ${kpis.totalInvoices} active billings`}
          iconType="growth"
          trend={5.1}
        />
      </div>

      {/* Main Grid: Command Center & Recent Invoices */}
      <div className={dashboardStyles.mainGrid}>
        {/* Left Column: Command Center */}
        <div className={dashboardStyles.sidebarColumn}>
          {/* Collection Health Card */}
          <div className={dashboardStyles.quickStatsCard}>
            <div className={dashboardStyles.quickStatsTitle}>
              <span>Collection Health</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#ff4c00]/20 text-[#ff7a45] font-semibold border border-[#ff4c00]/30">
                Live
              </span>
            </div>

            <div className="mt-4 mb-5">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-2xl font-bold text-white tracking-tight">
                  {kpis.paidPercentage.toFixed(1)}%
                </span>
                <span className="text-xs text-zinc-400">
                  {kpis.paidCount} of {kpis.totalInvoices} settled
                </span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#ff4c00] to-[#5651da] h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${Math.min(100, Math.max(kpis.paidPercentage, 4))}%` }}
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className={dashboardStyles.quickStatsRow}>
                <span className={dashboardStyles.quickStatsLabel}>Total Billed</span>
                <span className={dashboardStyles.quickStatsValue}>
                  {currencyFmt(kpis.totalPaid + kpis.totalUnpaid, "USD")}
                </span>
              </div>
              <div className={dashboardStyles.quickStatsRow}>
                <span className={dashboardStyles.quickStatsLabel}>Paid Volume</span>
                <span className="font-semibold text-emerald-400">
                  {currencyFmt(kpis.totalPaid, "USD")}
                </span>
              </div>
              <div className={dashboardStyles.quickStatsRow}>
                <span className={dashboardStyles.quickStatsLabel}>Pending Volume</span>
                <span className="font-semibold text-amber-400">
                  {currencyFmt(kpis.totalUnpaid, "USD")}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className={dashboardStyles.cardContainer}>
            <div className="p-6">
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider text-zinc-400">
                Quick Actions
              </h3>
              <div className={dashboardStyles.quickActionsContainer}>
                <button
                  onClick={() => router.push("/app/invoices")}
                  className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionBlue}`}
                >
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconBlue}`}>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={dashboardStyles.quickActionText}>AI Invoice Generator</span>
                    <span className={dashboardStyles.quickActionSubtext}>Generate invoices via natural language</span>
                  </div>
                </button>

                <button
                  onClick={() => router.push("/app/create-invoice")}
                  className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionPurple}`}
                >
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconPurple}`}>
                    <Plus className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={dashboardStyles.quickActionText}>Blank Invoice</span>
                    <span className={dashboardStyles.quickActionSubtext}>Create customized manual billing</span>
                  </div>
                </button>

                <button
                  onClick={() => router.push("/app/business")}
                  className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionGray}`}
                >
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconGray}`}>
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={dashboardStyles.quickActionText}>Business Profile</span>
                    <span className={dashboardStyles.quickActionSubtext}>
                      {businessProfile?.businessName ? "Configured & active" : "Set up business details"}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => router.push("/app/invoices")}
                  className={`${dashboardStyles.quickActionButton} ${dashboardStyles.quickActionGray}`}
                >
                  <div className={`${dashboardStyles.quickActionIconContainer} ${dashboardStyles.quickActionIconGray}`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={dashboardStyles.quickActionText}>All Invoices Archive</span>
                    <span className={dashboardStyles.quickActionSubtext}>Manage and export all records</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Invoices Explorer */}
        <div className={dashboardStyles.contentColumn}>
          <div className={dashboardStyles.cardContainerOverflow}>
            {/* Table Header with Filters & Search */}
            <div className={dashboardStyles.tableHeader}>
              <div className={dashboardStyles.tableHeaderContent}>
                <div>
                  <h3 className={dashboardStyles.tableTitle}>
                    <span>Recent Invoices</span>
                    <span className="text-xs px-2 py-0.5 rounded-md bg-white/10 text-zinc-300 font-mono">
                      {storedInvoices.length}
                    </span>
                  </h3>
                  <p className={dashboardStyles.tableSubtitle}>
                    Real-time ledger of your latest client invoices and payments
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Status Filter Tabs */}
                  <div className="flex items-center p-1 rounded-xl bg-[#0b0a0e] border border-white/10 text-xs font-medium">
                    <button
                      onClick={() => setTableFilter("all")}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        tableFilter === "all"
                          ? "bg-[#ff4c00] text-white shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setTableFilter("paid")}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        tableFilter === "paid"
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Paid
                    </button>
                    <button
                      onClick={() => setTableFilter("pending")}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        tableFilter === "pending"
                          ? "bg-amber-600 text-white shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Pending
                    </button>
                  </div>

                  {/* View all link */}
                  <button
                    onClick={() => router.push("/app/invoices")}
                    className={dashboardStyles.tableActionButton}
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center">
                <div className="relative w-full max-w-sm">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by client or invoice #..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#0b0a0e] border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff4c00]/50 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-white"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className={dashboardStyles.tableContainer}>
              <table className={dashboardStyles.table}>
                <thead>
                  <tr className={dashboardStyles.tableHead}>
                    <th className={dashboardStyles.tableHeaderCell}>Client & ID</th>
                    <th className={dashboardStyles.tableHeaderCell}>Amount</th>
                    <th className={dashboardStyles.tableHeaderCell}>Status</th>
                    <th className={dashboardStyles.tableHeaderCell}>Due Date</th>
                    <th className={dashboardStyles.tableHeaderCellRight}>Action</th>
                  </tr>
                </thead>
                <tbody className={dashboardStyles.tableBody}>
                  {recent.map((inv) => {
                    const clientName = getClientName(inv);
                    const clientInitial = getClientInitial(inv);

                    return (
                      <tr
                        key={inv.id}
                        className={dashboardStyles.tableRow}
                        onClick={() => openInvoice(inv)}
                      >
                        <td className={dashboardStyles.tableCell}>
                          <div className="flex items-center gap-3">
                            <div className={dashboardStyles.clientAvatar}>
                              {clientInitial}
                            </div>
                            <div className="min-w-0">
                              <div className={dashboardStyles.clientInfo}>
                                {clientName}
                              </div>
                              <div className={dashboardStyles.clientSubInfo}>
                                #{inv.id}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className={dashboardStyles.amountCell}>
                            {currencyFmt(inv.amount, inv.currency)}
                          </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <StatusBadge status={inv.status} size="default" showIcon={true} />
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className={dashboardStyles.dateCell}>
                            {inv.dueDate ? formatDate(inv.dueDate) : "—"}
                          </div>
                        </td>
                        <td className={dashboardStyles.tableCell}>
                          <div className="text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openInvoice(inv);
                              }}
                              className={dashboardStyles.actionButton}
                            >
                              <Eye className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                              <span>View</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {/* Empty state when no invoices or search returns nothing */}
                  {recent.length === 0 && !loading && (
                    <tr>
                      <td colSpan={5} className={dashboardStyles.emptyState}>
                        <div className="max-w-xs mx-auto">
                          <FileText className={dashboardStyles.emptyStateIcon} />
                          <div className={dashboardStyles.emptyStateMessage}>
                            {searchQuery ? "No matching invoices found" : "No invoices created yet"}
                          </div>
                          <p className="text-xs text-zinc-500 mt-1">
                            {searchQuery
                              ? "Try searching for a different client or invoice number."
                              : "Start issuing professional invoices and getting paid faster."}
                          </p>
                          {!searchQuery && (
                            <button
                              onClick={() => router.push("/app/create-invoice")}
                              className={dashboardStyles.emptyStateAction}
                            >
                              <Plus className="w-4 h-4" />
                              Create your first Invoice
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
