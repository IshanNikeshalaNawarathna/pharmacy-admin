"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  PackageCheck,
  PackagePlus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Truck,
  Clock3,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  MOCK_SHIPMENTS,
  type ShipmentStatus,
} from "@/mocks/shipments";

const statusTone: Record<ShipmentStatus, Tone> = {
  Preparing: "neutral",
  "In transit": "info",
  "Out for delivery": "warning",
  Delivered: "success",
  Returned: "danger",
};

const tabs = ["All", "Preparing", "In transit", "Out for delivery", "Delivered"] as const;

export function ShipmentsPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [carrierFilter, setCarrierFilter] = useState("All carriers");
  const [selected, setSelected] = useState<string[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const [createShipmentOpen, setCreateShipmentOpen] = useState(false);

  const carriers = Array.from(
    new Set(MOCK_SHIPMENTS.map((shipment) => shipment.carrier)),
  );

  const exportShipments = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Shipment ID,Order ID,Customer,Destination,Carrier,Tracking,Dispatched,ETA,Parcels,Status";
      const rows = filteredShipments.map((shipment) =>
        [
          shipment.id,
          shipment.orderId,
          shipment.customer,
          shipment.destination,
          shipment.carrier,
          shipment.tracking,
          shipment.dispatched,
          shipment.eta,
          shipment.parcels,
          shipment.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "shipments.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const filteredShipments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_SHIPMENTS.filter((shipment) => {
      const matchesTab =
        activeTab === "All" || shipment.status === activeTab;
      const matchesCarrier =
        carrierFilter === "All carriers" ||
        shipment.carrier === carrierFilter;
      const matchesQuery =
        !normalizedQuery ||
        shipment.id.toLowerCase().includes(normalizedQuery) ||
        shipment.orderId.toLowerCase().includes(normalizedQuery) ||
        shipment.customer.toLowerCase().includes(normalizedQuery) ||
        shipment.tracking.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesCarrier && matchesQuery;
    });
  }, [activeTab, carrierFilter, query]);

  const allVisibleSelected =
    filteredShipments.length > 0 &&
    filteredShipments.every((shipment) => selected.includes(shipment.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredShipments.some((shipment) => shipment.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredShipments.map((shipment) => shipment.id),
            ]),
          ),
    );
  };

  const toggleShipment = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Shipments"
        description="Track orders from dispatch through final delivery."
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
                    onClick={() => exportShipments("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportShipments("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setCreateShipmentOpen(true)}>
              <PackagePlus className="h-4 w-4" />
              Create shipment
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Out for delivery"
          value="9"
          delta="Due today"
          icon={Truck}
        />
        <StatCard
          label="In transit"
          value="16"
          delta="Across 6 carriers"
          icon={Clock3}
        />
        <StatCard
          label="Delivered today"
          value="12"
          delta="+33% vs yesterday"
          deltaTone="up"
          icon={PackageCheck}
        />
        <StatCard
          label="Returned"
          value="2"
          delta="Needs follow-up"
          deltaTone="down"
          icon={RotateCcw}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_SHIPMENTS.length
                  : MOCK_SHIPMENTS.filter(
                      (shipment) => shipment.status === tab,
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
              placeholder="Search shipment, order or tracking..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={carrierFilter}
                onChange={(event) => setCarrierFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by carrier"
              >
                <option>All carriers</option>
                {carriers.map((carrier) => (
                  <option key={carrier}>{carrier}</option>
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
          <table className="w-full min-w-[940px] text-left">
            <thead>
              <tr className="border-b border-line bg-surface-2/50 text-xs font-medium uppercase tracking-wide text-muted">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleAll}
                    aria-label="Select all visible shipments"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Shipment</th>
                <th className="px-3 py-3">Customer</th>
                <th className="px-3 py-3">Destination</th>
                <th className="px-3 py-3">Carrier</th>
                <th className="px-3 py-3">Dispatched</th>
                <th className="px-3 py-3">ETA</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredShipments.map((shipment) => (
                <tr
                  key={shipment.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(shipment.id)}
                      onChange={() => toggleShipment(shipment.id)}
                      aria-label={`Select ${shipment.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button className="font-semibold text-brand-700 hover:underline">
                      {shipment.id}
                    </button>
                    <p className="mt-0.5 text-xs text-muted">
                      {shipment.orderId} · {shipment.parcels}{" "}
                      {shipment.parcels === 1 ? "parcel" : "parcels"}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {shipment.initials}
                      </span>
                      <span className="font-medium">{shipment.customer}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">{shipment.destination}</td>
                  <td className="px-3 py-3">
                    <p className="font-medium">{shipment.carrier}</p>
                    <p className="mt-0.5 text-xs text-muted tabular">
                      {shipment.tracking}
                    </p>
                  </td>
                  <td className="px-3 py-3">{shipment.dispatched}</td>
                  <td className="px-3 py-3">{shipment.eta}</td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[shipment.status]}>
                      {shipment.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${shipment.id}`}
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

        {filteredShipments.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No shipments found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredShipments.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_SHIPMENTS.length}
            </span>{" "}
            shipments
          </p>
          <div className="flex items-center gap-1">
            <Button variant="secondary" size="sm" aria-label="Previous page" disabled>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <button className="h-8 min-w-8 rounded-input bg-brand-600 px-2 text-sm font-medium text-on-brand">
              1
            </button>
            <Button variant="secondary" size="sm" aria-label="Next page" disabled>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {createShipmentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close create shipment dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setCreateShipmentOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-shipment-title"
            className="relative w-full max-w-xl rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="create-shipment-title" className="text-lg font-semibold">
                  Create shipment
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Dispatch an order and add tracking details.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setCreateShipmentOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setCreateShipmentOpen(false);
              }}
            >
              <label className="text-sm font-medium">
                Order
                <select
                  required
                  defaultValue=""
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  <option value="" disabled>
                    Select order
                  </option>
                  {MOCK_SHIPMENTS.map((shipment) => (
                    <option key={shipment.id} value={shipment.orderId}>
                      {shipment.orderId} — {shipment.customer}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Destination
                <input
                  required
                  placeholder="City or district"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Carrier
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  {carriers.map((carrier) => (
                    <option key={carrier}>{carrier}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Tracking number
                <input
                  required
                  placeholder="Enter tracking reference"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Parcels
                <input
                  required
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Dispatch date
                <input
                  required
                  type="date"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Estimated delivery
                <input
                  required
                  type="date"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Status
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Preparing</option>
                  <option>In transit</option>
                  <option>Out for delivery</option>
                  <option>Delivered</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 md:col-span-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setCreateShipmentOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  <PackagePlus className="h-4 w-4" />
                  Create shipment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
