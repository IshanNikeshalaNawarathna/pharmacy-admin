"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  Truck,
  Users,
  Clock3,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import {
  MOCK_DELIVERY_ZONES,
  type DeliveryStatus,
} from "@/mocks/delivery";

const statusTone: Record<DeliveryStatus, Tone> = {
  Active: "success",
  Limited: "warning",
  Inactive: "neutral",
};

const tabs = ["All", "Active", "Limited", "Inactive"] as const;

export function DeliveryZonesPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [districtFilter, setDistrictFilter] = useState("All districts");
  const [selected, setSelected] = useState<string[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const [addZoneOpen, setAddZoneOpen] = useState(false);

  const districts = Array.from(
    new Set(MOCK_DELIVERY_ZONES.flatMap((zone) => zone.districts)),
  );

  const exportZones = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Zone ID,Zone,Coverage,Cities,Delivery fee,Free delivery at,ETA,Couriers,Status";
      const rows = filteredZones.map((zone) =>
        [
          zone.id,
          zone.name,
          zone.districts.join("; "),
          zone.cities,
          zone.fee,
          zone.freeDeliveryAt,
          zone.eta,
          zone.courierCount,
          zone.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "delivery-zones.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const filteredZones = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_DELIVERY_ZONES.filter((zone) => {
      const matchesTab =
        activeTab === "All" || zone.status === activeTab;
      const matchesDistrict =
        districtFilter === "All districts" ||
        zone.districts.includes(districtFilter);
      const matchesQuery =
        !normalizedQuery ||
        zone.id.toLowerCase().includes(normalizedQuery) ||
        zone.name.toLowerCase().includes(normalizedQuery) ||
        zone.districts.some((district) =>
          district.toLowerCase().includes(normalizedQuery),
        );
      return matchesTab && matchesDistrict && matchesQuery;
    });
  }, [activeTab, districtFilter, query]);

  const allVisibleSelected =
    filteredZones.length > 0 &&
    filteredZones.every((zone) => selected.includes(zone.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredZones.some((zone) => zone.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredZones.map((zone) => zone.id),
            ]),
          ),
    );
  };

  const toggleZone = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Delivery Zones"
        description="Configure service coverage, delivery fees, ETAs, and courier capacity."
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
                    onClick={() => exportZones("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportZones("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setAddZoneOpen(true)}>
              <Plus className="h-4 w-4" />
              Add zone
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Coverage zones"
          value="24"
          delta="+2 this month"
          deltaTone="up"
          icon={MapPin}
        />
        <StatCard
          label="Active districts"
          value="25"
          delta="Across 9 provinces"
          icon={Truck}
        />
        <StatCard
          label="Courier partners"
          value="43"
          delta="12 zones covered"
          icon={Users}
        />
        <StatCard
          label="Avg. delivery time"
          value="1.8 days"
          delta="-0.3 vs last month"
          deltaTone="up"
          icon={Clock3}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_DELIVERY_ZONES.length
                  : MOCK_DELIVERY_ZONES.filter(
                      (zone) => zone.status === tab,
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
              placeholder="Search zone or district..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={districtFilter}
                onChange={(event) => setDistrictFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by district"
              >
                <option>All districts</option>
                {districts.map((district) => (
                  <option key={district}>{district}</option>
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
                    aria-label="Select all visible delivery zones"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Zone</th>
                <th className="px-3 py-3">Coverage</th>
                <th className="px-3 py-3 text-right">Delivery fee</th>
                <th className="px-3 py-3">ETA</th>
                <th className="px-3 py-3 text-right">Couriers</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredZones.map((zone) => (
                <tr
                  key={zone.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(zone.id)}
                      onChange={() => toggleZone(zone.id)}
                      aria-label={`Select ${zone.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <button className="font-semibold text-brand-700 hover:underline">
                          {zone.name}
                        </button>
                        <p className="mt-0.5 text-xs text-muted">{zone.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p>{zone.districts.join(", ")}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {zone.cities} cities
                    </p>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <p className="font-semibold tabular">
                      <Money amount={zone.fee} />
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      Free from <Money amount={zone.freeDeliveryAt} />
                    </p>
                  </td>
                  <td className="px-3 py-3">{zone.eta}</td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    {zone.courierCount}
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[zone.status]}>
                      {zone.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${zone.id}`}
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

        {filteredZones.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No delivery zones found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredZones.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_DELIVERY_ZONES.length}
            </span>{" "}
            zones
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

      {addZoneOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close add zone dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setAddZoneOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-zone-title"
            className="relative w-full max-w-xl rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="add-zone-title" className="text-lg font-semibold">
                  Add delivery zone
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Configure coverage and delivery terms.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAddZoneOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setAddZoneOpen(false);
              }}
            >
              <label className="text-sm font-medium">
                Zone name
                <input
                  required
                  placeholder="e.g. Colombo Metro"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                District
                <select
                  required
                  defaultValue=""
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  <option value="" disabled>
                    Select district
                  </option>
                  {districts.map((district) => (
                    <option key={district}>{district}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Delivery fee
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="250"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Free delivery from
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="5000"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Estimated delivery
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Same day</option>
                  <option>1–2 days</option>
                  <option>2–3 days</option>
                  <option>3–5 days</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                Courier capacity
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="10"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Status
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Active</option>
                  <option>Limited</option>
                  <option>Inactive</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 md:col-span-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setAddZoneOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  Add zone
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
