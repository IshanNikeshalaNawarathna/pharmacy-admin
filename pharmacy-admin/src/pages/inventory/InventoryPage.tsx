"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  PackageCheck,
  PackageMinus,
  PackagePlus,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  Upload,
  Warehouse,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import { MOCK_STOCK_ITEMS, type StockStatus } from "@/mocks/inventory";

const statusTone: Record<StockStatus, Tone> = {
  "In stock": "success",
  "Low stock": "warning",
  "Out of stock": "danger",
};

const tabs = ["All", "In stock", "Low stock", "Out of stock"] as const;

export function InventoryPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [locationFilter, setLocationFilter] = useState("All locations");
  const [selected, setSelected] = useState<string[]>([]);
  const [stockModalOpen, setStockModalOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [bulkFileName, setBulkFileName] = useState("");
  const [stockEntryMode, setStockEntryMode] = useState<"manual" | "bulk">("manual");

  const downloadStockTemplate = () => {
    const header =
      "SKU,Batch Number,Quantity,Warehouse Location,Reorder Level,Expiry Date,Stock Notes";
    const example =
      "ATV-20-TAB,ATV2604,100,A-01-04,80,2028-04,Received stock";
    const blob = new Blob([[header, example].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "inventory-bulk-upload-template.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const exportInventory = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Medicine ID,Medicine,SKU,Batch,Location,Available,Reorder level,Expiry,Status";
      const rows = filteredItems.map((item) =>
        [
          item.id,
          item.medicine,
          item.sku,
          item.batch,
          item.location,
          item.available,
          item.reorderLevel,
          item.expiry,
          item.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "inventory.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const locations = Array.from(
    new Set(MOCK_STOCK_ITEMS.map((item) => item.location.slice(0, 1))),
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_STOCK_ITEMS.filter((item) => {
      const matchesTab =
        activeTab === "All" || item.status === activeTab;
      const matchesLocation =
        locationFilter === "All locations" ||
        item.location.startsWith(locationFilter);
      const matchesQuery =
        !normalizedQuery ||
        item.id.toLowerCase().includes(normalizedQuery) ||
        item.medicine.toLowerCase().includes(normalizedQuery) ||
        item.sku.toLowerCase().includes(normalizedQuery) ||
        item.batch.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesLocation && matchesQuery;
    });
  }, [activeTab, locationFilter, query]);

  const allVisibleSelected =
    filteredItems.length > 0 &&
    filteredItems.every((item) => selected.includes(item.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredItems.some((item) => item.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredItems.map((item) => item.id),
            ]),
          ),
    );
  };

  const toggleItem = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Inventory"
        description="Monitor stock levels, batches, storage locations, and replenishment."
        actions={
          <>
            <div className="relative">
              <Button
                variant="secondary"
                onClick={() => setExportOpen((open) => !open)}
                aria-expanded={exportOpen}
              >
                <Download className="h-4 w-4" />
                Export
                <ChevronDown className="h-4 w-4" />
              </Button>
              {exportOpen && (
                <div className="absolute right-0 z-30 mt-2 w-40 overflow-hidden rounded-input border border-line bg-surface p-1 shadow-lg">
                  <button
                    type="button"
                    onClick={() => exportInventory("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportInventory("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setStockModalOpen(true)}>
              <PackagePlus className="h-4 w-4" />
              Add stock
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Stock value"
          value="LKR 1.82M"
          delta="+6% this month"
          deltaTone="up"
          icon={Warehouse}
        />
        <StatCard
          label="In stock"
          value="418"
          delta="Across 12 locations"
          icon={PackageCheck}
        />
        <StatCard
          label="Low stock"
          value="24"
          delta="Needs reorder"
          deltaTone="down"
          icon={TriangleAlert}
        />
        <StatCard
          label="Out of stock"
          value="8"
          delta="Unfulfilled lines"
          deltaTone="down"
          icon={PackageMinus}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_STOCK_ITEMS.length
                  : MOCK_STOCK_ITEMS.filter(
                      (item) => item.status === tab,
                    ).length;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative shrink-0 px-3 py-4 text-sm font-medium transition ${
                    activeTab === tab
                      ? "text-brand-700"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {tab}
                  <span className="ml-1.5 text-xs tabular text-muted">
                    ({count})
                  </span>
                  {activeTab === tab && (
                    <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-600" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-b border-line p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search medicine, SKU or batch..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={locationFilter}
                onChange={(event) => setLocationFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by warehouse zone"
              >
                <option>All locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    Zone {location}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            </div>
            <Button variant="secondary" size="sm">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        {selected.length > 0 && (
          <div className="flex items-center justify-between border-b border-line bg-brand-50 px-4 py-2.5">
            <span className="text-sm font-medium text-brand-700">
              {selected.length} selected
            </span>
            <Button variant="ghost" size="sm" onClick={() => setSelected([])}>
              Clear
            </Button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left">
            <thead>
              <tr className="border-b border-line bg-surface-2/50 text-xs font-medium uppercase tracking-wide text-muted">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleAll}
                    aria-label="Select all visible stock items"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Medicine</th>
                <th className="px-3 py-3">Batch</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3 text-right">Available</th>
                <th className="px-3 py-3 text-right">Reorder level</th>
                <th className="px-3 py-3">Expiry</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() => toggleItem(item.id)}
                      aria-label={`Select ${item.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-semibold text-brand-700">
                        {item.initials}
                      </span>
                      <div>
                        <button className="font-semibold text-brand-700 hover:underline">
                          {item.medicine}
                        </button>
                        <p className="mt-0.5 text-xs text-muted">
                          {item.sku} · <Money amount={item.value} />
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-medium tabular">
                    {item.batch}
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded-md border border-line bg-surface-2 px-2 py-1 font-medium tabular">
                      {item.location}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    {item.available}
                  </td>
                  <td className="px-3 py-3 text-right text-muted tabular">
                    {item.reorderLevel}
                  </td>
                  <td className="px-3 py-3">{item.expiry}</td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[item.status]}>
                      {item.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${item.id}`}
                      className="rounded-input p-2 text-muted opacity-70 hover:bg-surface-2 hover:text-fg group-hover:opacity-100"
                    >
                      <Ellipsis className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No inventory items found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredItems.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_STOCK_ITEMS.length}
            </span>{" "}
            stock items
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="secondary"
              size="sm"
              aria-label="Previous page"
              disabled
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <button className="h-8 min-w-8 rounded-input bg-brand-600 px-2 text-sm font-medium text-on-brand">
              1
            </button>
            <Button
              variant="secondary"
              size="sm"
              aria-label="Next page"
              disabled
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {stockModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close add stock dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setStockModalOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-stock-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="add-stock-title" className="text-lg font-semibold">
                  Add stock
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Receive inventory into a warehouse location.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setStockModalOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setStockModalOpen(false);
              }}
            >
              <div className="md:col-span-2 grid grid-cols-2 rounded-input bg-surface-2 p-1">
                <button
                  type="button"
                  onClick={() => setStockEntryMode("manual")}
                  className={`h-9 rounded-md text-sm font-medium transition ${
                    stockEntryMode === "manual"
                      ? "bg-surface text-fg shadow-sm"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  Manual entry
                </button>
                <button
                  type="button"
                  onClick={() => setStockEntryMode("bulk")}
                  className={`h-9 rounded-md text-sm font-medium transition ${
                    stockEntryMode === "bulk"
                      ? "bg-surface text-fg shadow-sm"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  Bulk upload
                </button>
              </div>

              {stockEntryMode === "bulk" && (
              <div className="md:col-span-2 rounded-card border border-line bg-surface-2/50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold">Bulk stock upload</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      Upload an Excel or CSV file to add multiple stock entries.
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    type="button"
                    onClick={downloadStockTemplate}
                  >
                    <Download className="h-4 w-4" />
                    Download template
                  </Button>
                </div>
                <p className="mt-3 text-xs text-muted">
                  Required columns: <span className="font-medium text-fg">SKU, Batch Number, Quantity, Warehouse Location, Reorder Level, Expiry Date</span>
                </p>
                <label className="mt-3 flex cursor-pointer items-center gap-3 rounded-input border border-dashed border-line bg-surface px-3 py-3 text-sm transition hover:border-brand-600">
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    className="hidden"
                    onChange={(event) =>
                      setBulkFileName(event.target.files?.[0]?.name ?? "")
                    }
                  />
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Upload className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">
                      {bulkFileName || "Choose Excel or CSV file"}
                    </span>
                    <span className="block text-xs text-muted">
                      .xlsx, .xls or .csv · Maximum 10 MB
                    </span>
                  </span>
                </label>
              </div>
              )}

              {stockEntryMode === "manual" && (
              <>
              <div className="md:col-span-2 flex items-center gap-3">
                <span className="h-px flex-1 bg-line" />
                <span className="text-xs font-medium uppercase tracking-wide text-muted">
                  Manual stock details
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>

              <label className="text-sm font-medium md:col-span-2">
                Medicine
                <select
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a medicine
                  </option>
                  {MOCK_STOCK_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.medicine} — {item.sku}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Batch number
                <input
                  placeholder="e.g. ATV2604"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Quantity
                <input
                  type="number"
                  min="1"
                  placeholder="0"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Warehouse location
                <input
                  placeholder="e.g. A-01-04"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Reorder level
                <input
                  type="number"
                  min="0"
                  placeholder="50"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Expiry date
                <input
                  type="month"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Stock notes
                <textarea
                  rows={2}
                  placeholder="Optional receiving notes"
                  className="mt-2 w-full resize-none rounded-input border border-line bg-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              </>
              )}
              <div className="flex justify-end gap-2 md:col-span-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setStockModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={stockEntryMode === "bulk" && !bulkFileName}
                >
                  {stockEntryMode === "bulk" ? <Upload className="h-4 w-4" /> : <PackagePlus className="h-4 w-4" />}
                  {stockEntryMode === "bulk" ? "Upload stock" : "Save stock"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
