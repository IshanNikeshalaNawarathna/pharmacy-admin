"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Timer,
  WalletCards,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import { formatMoney } from "@/lib/money";
import { useUiStore } from "@/store/uiStore";
import { MOCK_ORDERS, type OrderStatus, type PaymentStatus } from "@/mocks/orders";

const statusTone: Record<OrderStatus, Tone> = {
  Pending: "neutral",
  "Prescription review": "warning",
  Processing: "info",
  Ready: "success",
  Shipped: "info",
  Delivered: "success",
  Cancelled: "danger",
};

const paymentTone: Record<PaymentStatus, Tone> = {
  Paid: "success",
  Unpaid: "warning",
  Refunded: "neutral",
};

const tabs = ["All", "Pending", "Prescription review", "Processing", "Shipped", "Delivered"] as const;

export function OrdersPage() {
  const countryCode = useUiStore((state) => state.countryCode);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [selected, setSelected] = useState<string[]>([]);
  const [paymentFilter, setPaymentFilter] = useState("All payments");
  const [exportOpen, setExportOpen] = useState(false);
  const [newOrderOpen, setNewOrderOpen] = useState(false);

  const exportOrders = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Order,Customer,Date,Status,Payment,Total";
      const rows = filteredOrders.map((order) =>
        [
          order.id,
          order.customer,
          order.date,
          order.status,
          order.payment,
          formatMoney(order.amount, countryCode),
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "orders.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const filteredOrders = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_ORDERS.filter((order) => {
      const matchesTab = activeTab === "All" || order.status === activeTab;
      const matchesPayment =
        paymentFilter === "All payments" || order.payment === paymentFilter;
      const matchesQuery =
        !normalizedQuery ||
        order.id.toLowerCase().includes(normalizedQuery) ||
        order.customer.toLowerCase().includes(normalizedQuery) ||
        order.email.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesPayment && matchesQuery;
    });
  }, [activeTab, paymentFilter, query]);

  const allVisibleSelected =
    filteredOrders.length > 0 &&
    filteredOrders.every((order) => selected.includes(order.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter((id) => !filteredOrders.some((order) => order.id === id))
        : Array.from(new Set([...current, ...filteredOrders.map((order) => order.id)])),
    );
  };

  const toggleOrder = (id: string) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Orders"
        description="Manage customer orders, fulfilment, and payment status."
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
                    onClick={() => exportOrders("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportOrders("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setNewOrderOpen(true)}>
              <Plus className="h-4 w-4" />
              New order
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Orders today" value="24" delta="+12% vs yesterday" deltaTone="up" icon={ShoppingBag} />
        <StatCard label="Awaiting action" value="6" delta="Prescription reviews" deltaTone="down" icon={Timer} />
        <StatCard label="Processing" value="8" delta="Ready for packing" icon={PackageCheck} />
        <StatCard
          label="Unpaid"
          value={formatMoney(
            MOCK_ORDERS.filter((order) => order.payment === "Unpaid")
              .reduce((total, order) => total + order.amount, 0),
            countryCode,
          )}
          delta="2 orders outstanding"
          icon={WalletCards}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_ORDERS.length
                  : MOCK_ORDERS.filter((order) => order.status === tab).length;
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
                  <span className="ml-1.5 text-xs tabular text-muted">({count})</span>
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
              placeholder="Search order or customer..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={paymentFilter}
                onChange={(event) => setPaymentFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by payment status"
              >
                <option>All payments</option>
                <option>Paid</option>
                <option>Unpaid</option>
                <option>Refunded</option>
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
                    aria-label="Select all visible orders"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Order</th>
                <th className="px-3 py-3">Customer</th>
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Payment</th>
                <th className="px-3 py-3 text-right">Total</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(order.id)}
                      onChange={() => toggleOrder(order.id)}
                      aria-label={`Select ${order.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button className="font-semibold text-brand-700 hover:underline">
                      {order.id}
                    </button>
                    <p className="mt-0.5 text-xs text-muted">
                      {order.items} {order.items === 1 ? "item" : "items"}
                      {order.prescription && " · Prescription"}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {order.initials}
                      </span>
                      <div>
                        <p className="font-medium">{order.customer}</p>
                        <p className="mt-0.5 text-xs text-muted">{order.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p>{order.date}</p>
                    <p className="mt-0.5 text-xs text-muted">{order.time}</p>
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[order.status]}>{order.status}</StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={paymentTone[order.payment]}>{order.payment}</StatusBadge>
                  </td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    <Money amount={order.amount} />
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${order.id}`}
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

        {filteredOrders.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No orders found</p>
            <p className="mt-1 text-sm text-muted">Try changing your search or filters.</p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing <span className="font-medium text-fg">{filteredOrders.length}</span> of{" "}
            <span className="font-medium text-fg">{MOCK_ORDERS.length}</span> orders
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

      {newOrderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close new order dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setNewOrderOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-order-title"
            className="relative w-full max-w-lg rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="new-order-title" className="text-lg font-semibold">
                  Create new order
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Add a customer and order details.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setNewOrderOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setNewOrderOpen(false);
              }}
            >
              <label className="text-sm font-medium md:col-span-2">
                Customer
                <input
                  required
                  placeholder="Search or enter customer name"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Order channel
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Web</option>
                  <option>Mobile</option>
                  <option>In pharmacy</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                Payment status
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Unpaid</option>
                  <option>Paid</option>
                </select>
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Notes
                <textarea
                  rows={3}
                  placeholder="Optional order notes"
                  className="mt-2 w-full resize-none rounded-input border border-line bg-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <div className="flex justify-end gap-2 md:col-span-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setNewOrderOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  Create order
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
