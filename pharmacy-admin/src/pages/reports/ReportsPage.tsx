"use client";

import { useState } from "react";
import {
  CalendarDays,
  ClipboardCheck,
  Download,
  PackageCheck,
  ShoppingBag,
  TrendingUp,
  WalletCards,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/data/StatusBadge";

const salesData = [
  { month: "Aug", sales: 218 },
  { month: "Sep", sales: 246 },
  { month: "Oct", sales: 232 },
  { month: "Nov", sales: 274 },
  { month: "Dec", sales: 298 },
  { month: "Jan", sales: 286 },
];

const reports = [
  {
    name: "Sales summary",
    description: "Revenue, orders, refunds, and tax",
    updated: "Updated 12 min ago",
    format: "CSV",
    icon: WalletCards,
  },
  {
    name: "Prescription activity",
    description: "Review volume, approvals, and rejections",
    updated: "Updated 28 min ago",
    format: "PDF",
    icon: ClipboardCheck,
  },
  {
    name: "Inventory movement",
    description: "Stock received, sold, and adjusted",
    updated: "Updated 1 hour ago",
    format: "CSV",
    icon: PackageCheck,
  },
  {
    name: "Customer growth",
    description: "New, active, and inactive customers",
    updated: "Updated 3 hours ago",
    format: "PDF",
    icon: ShoppingBag,
  },
];

export function ReportsPage() {
  const [createReportOpen, setCreateReportOpen] = useState(false);

  return (
    <>
      <PageHeader
        title="Reports"
        description="Review performance trends and download operational reports."
        actions={
          <>
            <Button variant="secondary">
              <CalendarDays className="h-4 w-4" />
              Jan 1 – Jan 31
            </Button>
            <Button onClick={() => setCreateReportOpen(true)}>
              <Download className="h-4 w-4" />
              Create report
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Net revenue"
          value="LKR 286K"
          delta="+14% vs last month"
          deltaTone="up"
          icon={WalletCards}
        />
        <StatCard
          label="Orders"
          value="1,248"
          delta="+8% vs last month"
          deltaTone="up"
          icon={ShoppingBag}
        />
        <StatCard
          label="Avg. order value"
          value="LKR 12,420"
          delta="+5% vs last month"
          deltaTone="up"
          icon={TrendingUp}
        />
        <StatCard
          label="Prescription approval"
          value="92%"
          delta="+3% vs last month"
          deltaTone="up"
          icon={ClipboardCheck}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
        <Card className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold">Revenue trend</h2>
              <p className="mt-1 text-sm text-muted">Sales over the last 6 months</p>
            </div>
            <StatusBadge tone="success">+9.2%</StatusBadge>
          </div>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#94a3b8"
                  strokeOpacity={0.25}
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                  width={38}
                  tickFormatter={(value) => `${value}K`}
                />
                <Tooltip
                  cursor={{ fill: "rgba(148,163,184,0.12)" }}
                  formatter={(value) => [`LKR ${value}K`, "Sales"]}
                />
                <Bar
                  dataKey="sales"
                  fill="#0f766e"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {createReportOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Close create report dialog"
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
              onClick={() => setCreateReportOpen(false)}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="create-report-title"
              className="relative w-full max-w-xl rounded-card border border-line bg-surface shadow-xl"
            >
              <div className="flex items-start justify-between border-b border-line px-5 py-4">
                <div>
                  <h2 id="create-report-title" className="text-lg font-semibold">
                    Create report
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Configure and generate an operational report.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setCreateReportOpen(false)}
                  className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  setCreateReportOpen(false);
                }}
              >
                <label className="text-sm font-medium md:col-span-2">
                  Report name
                  <input
                    required
                    placeholder="e.g. January sales summary"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium">
                  Report type
                  <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                    <option>Sales summary</option>
                    <option>Prescription activity</option>
                    <option>Inventory movement</option>
                    <option>Customer growth</option>
                    <option>Payment reconciliation</option>
                    <option>Shipment performance</option>
                  </select>
                </label>
                <label className="text-sm font-medium">
                  Format
                  <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                    <option>PDF</option>
                    <option>CSV</option>
                    <option>Excel</option>
                  </select>
                </label>
                <label className="text-sm font-medium">
                  Start date
                  <input
                    required
                    type="date"
                    defaultValue="2027-01-01"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium">
                  End date
                  <input
                    required
                    type="date"
                    defaultValue="2027-01-31"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium">
                  Group by
                  <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Country</option>
                  </select>
                </label>
                <label className="text-sm font-medium">
                  Delivery
                  <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                    <option>Download now</option>
                    <option>Email to me</option>
                    <option>Email to finance team</option>
                  </select>
                </label>
                <div className="flex justify-end gap-2 md:col-span-2">
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => setCreateReportOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    <Download className="h-4 w-4" />
                    Generate report
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        <Card className="p-5">
          <div>
            <h2 className="text-base font-semibold">Performance summary</h2>
            <p className="mt-1 text-sm text-muted">Current period</p>
          </div>
          <div className="mt-5 space-y-5">
            {[
              ["Order fulfilment", "94%", "bg-emerald-500"],
              ["Prescription approval", "92%", "bg-sky-500"],
              ["Payment collection", "88%", "bg-violet-500"],
              ["Delivery on time", "91%", "bg-amber-500"],
            ].map(([label, value, color]) => (
              <div key={label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted">{label}</span>
                  <span className="font-semibold tabular">{value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className={`h-full rounded-full ${color}`}
                    style={{ width: value }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold">Available reports</h2>
          <p className="mt-1 text-sm text-muted">
            Pre-built operational reports ready to export
          </p>
        </div>
        <div className="divide-y divide-line">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <div
                key={report.name}
                className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{report.name}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {report.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 sm:text-right">
                  <div>
                    <p className="text-xs text-muted">{report.updated}</p>
                    <StatusBadge tone="neutral">{report.format}</StatusBadge>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    aria-label={`Download ${report.name}`}
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}
