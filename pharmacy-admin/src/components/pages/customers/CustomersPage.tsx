"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  UserCheck,
  UserMinus,
  Users,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import { MOCK_CUSTOMERS, type CustomerStatus } from "@/mocks/customers";

const tabs = ["All", "Active", "Inactive"] as const;

export function CustomersPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [locationFilter, setLocationFilter] = useState("All locations");
  const [selected, setSelected] = useState<string[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const [addCustomerOpen, setAddCustomerOpen] = useState(false);

  const exportCustomers = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Customer ID,Name,Email,Phone,Location,Orders,Status";
      const rows = filteredCustomers.map((customer) =>
        [
          customer.id,
          customer.name,
          customer.email,
          customer.phone,
          customer.location,
          customer.orders,
          customer.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "customers.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const locations = Array.from(
    new Set(MOCK_CUSTOMERS.map((customer) => customer.location)),
  );

  const filteredCustomers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_CUSTOMERS.filter((customer) => {
      const matchesTab =
        activeTab === "All" ||
        customer.status === (activeTab as CustomerStatus);
      const matchesLocation =
        locationFilter === "All locations" ||
        customer.location === locationFilter;
      const matchesQuery =
        !normalizedQuery ||
        customer.id.toLowerCase().includes(normalizedQuery) ||
        customer.name.toLowerCase().includes(normalizedQuery) ||
        customer.email.toLowerCase().includes(normalizedQuery) ||
        customer.phone.includes(normalizedQuery);
      return matchesTab && matchesLocation && matchesQuery;
    });
  }, [activeTab, locationFilter, query]);

  const allVisibleSelected =
    filteredCustomers.length > 0 &&
    filteredCustomers.every((customer) => selected.includes(customer.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredCustomers.some((customer) => customer.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredCustomers.map((customer) => customer.id),
            ]),
          ),
    );
  };

  const toggleCustomer = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Customers"
        description="View customer profiles, order history, and account activity."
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
                    onClick={() => exportCustomers("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportCustomers("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setAddCustomerOpen(true)}>
              <Plus className="h-4 w-4" />
              Add customer
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total customers"
          value="1,284"
          delta="+48 this month"
          deltaTone="up"
          icon={Users}
        />
        <StatCard
          label="Active customers"
          value="1,156"
          delta="90% of total"
          icon={UserCheck}
        />
        <StatCard
          label="New this month"
          value="48"
          delta="+12% vs last month"
          deltaTone="up"
          icon={Plus}
        />
        <StatCard
          label="Inactive"
          value="128"
          delta="No recent activity"
          deltaTone="down"
          icon={UserMinus}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_CUSTOMERS.length
                  : MOCK_CUSTOMERS.filter(
                      (customer) => customer.status === tab,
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
              placeholder="Search customer, email or phone..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={locationFilter}
                onChange={(event) => setLocationFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by location"
              >
                <option>All locations</option>
                {locations.map((location) => (
                  <option key={location}>{location}</option>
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
          <table className="w-full min-w-[960px] text-left">
            <thead>
              <tr className="border-b border-line bg-surface-2/50 text-xs font-medium uppercase tracking-wide text-muted">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={toggleAll}
                    aria-label="Select all visible customers"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Customer</th>
                <th className="px-3 py-3">Contact</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3">Joined</th>
                <th className="px-3 py-3">Orders</th>
                <th className="px-3 py-3 text-right">Total spent</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(customer.id)}
                      onChange={() => toggleCustomer(customer.id)}
                      aria-label={`Select ${customer.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {customer.initials}
                      </span>
                      <div>
                        <button className="font-semibold text-brand-700 hover:underline">
                          {customer.name}
                        </button>
                        <p className="mt-0.5 text-xs text-muted">
                          {customer.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p>{customer.email}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {customer.phone}
                    </p>
                  </td>
                  <td className="px-3 py-3">{customer.location}</td>
                  <td className="px-3 py-3">{customer.joined}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-muted" />
                      <span className="font-medium">{customer.orders}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    <Money amount={customer.spent} />
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge
                      tone={customer.status === "Active" ? "success" : "neutral"}
                    >
                      {customer.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${customer.id}`}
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

        {filteredCustomers.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No customers found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredCustomers.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_CUSTOMERS.length}
            </span>{" "}
            customers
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

      {addCustomerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close add customer dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setAddCustomerOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-customer-title"
            className="relative w-full max-w-xl rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="add-customer-title" className="text-lg font-semibold">
                  Add customer
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Create a customer profile for future orders.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAddCustomerOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setAddCustomerOpen(false);
              }}
            >
              <label className="text-sm font-medium">
                Full name
                <input
                  required
                  placeholder="Customer name"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Email address
                <input
                  required
                  type="email"
                  placeholder="name@example.com"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Phone number
                <input
                  required
                  type="tel"
                  placeholder="+94 77 123 4567"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Location
                <select
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select location
                  </option>
                  {locations.map((location) => (
                    <option key={location}>{location}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Address
                <textarea
                  rows={3}
                  placeholder="Customer delivery address"
                  className="mt-2 w-full resize-none rounded-input border border-line bg-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Account status
                <select
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>
              <div className="flex items-end justify-end gap-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setAddCustomerOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  Add customer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
