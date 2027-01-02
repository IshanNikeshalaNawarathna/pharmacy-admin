"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  FileCheck2,
  FileClock,
  FilePlus2,
  ReceiptText,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import { MOCK_INVOICES, type InvoiceStatus } from "@/mocks/invoices";

const statusTone: Record<InvoiceStatus, Tone> = {
  Draft: "neutral",
  Sent: "info",
  Paid: "success",
  Overdue: "danger",
  Cancelled: "neutral",
};

const tabs = ["All", "Draft", "Sent", "Paid", "Overdue"] as const;

export function InvoicesPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [methodFilter, setMethodFilter] = useState("All methods");
  const [selected, setSelected] = useState<string[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const [createInvoiceOpen, setCreateInvoiceOpen] = useState(false);

  const methods = Array.from(
    new Set(MOCK_INVOICES.map((invoice) => invoice.method)),
  );

  const exportInvoices = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Invoice ID,Order ID,Customer,Issued,Due date,Payment method,Amount,Status";
      const rows = filteredInvoices.map((invoice) =>
        [
          invoice.id,
          invoice.orderId,
          invoice.customer,
          invoice.issued,
          invoice.due,
          invoice.method,
          invoice.amount,
          invoice.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "invoices.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const filteredInvoices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_INVOICES.filter((invoice) => {
      const matchesTab =
        activeTab === "All" || invoice.status === activeTab;
      const matchesMethod =
        methodFilter === "All methods" || invoice.method === methodFilter;
      const matchesQuery =
        !normalizedQuery ||
        invoice.id.toLowerCase().includes(normalizedQuery) ||
        invoice.orderId.toLowerCase().includes(normalizedQuery) ||
        invoice.customer.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesMethod && matchesQuery;
    });
  }, [activeTab, methodFilter, query]);

  const allVisibleSelected =
    filteredInvoices.length > 0 &&
    filteredInvoices.every((invoice) => selected.includes(invoice.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredInvoices.some((invoice) => invoice.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredInvoices.map((invoice) => invoice.id),
            ]),
          ),
    );
  };

  const toggleInvoice = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Invoices"
        description="Create, send, and track customer invoices."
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
                    onClick={() => exportInvoices("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportInvoices("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setCreateInvoiceOpen(true)}>
              <FilePlus2 className="h-4 w-4" />
              Create invoice
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Issued this month"
          value="LKR 286K"
          delta="+14% vs last month"
          deltaTone="up"
          icon={ReceiptText}
        />
        <StatCard
          label="Paid"
          value="LKR 224K"
          delta="78 invoices"
          icon={FileCheck2}
        />
        <StatCard
          label="Outstanding"
          value="LKR 18,640"
          delta="9 unpaid invoices"
          icon={FileClock}
        />
        <StatCard
          label="Overdue"
          value="LKR 5,450"
          delta="1 invoice overdue"
          deltaTone="down"
          icon={TriangleAlert}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_INVOICES.length
                  : MOCK_INVOICES.filter(
                      (invoice) => invoice.status === tab,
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
              placeholder="Search invoice, order or customer..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={methodFilter}
                onChange={(event) => setMethodFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by payment method"
              >
                <option>All methods</option>
                {methods.map((method) => (
                  <option key={method}>{method}</option>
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
                    aria-label="Select all visible invoices"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Invoice</th>
                <th className="px-3 py-3">Customer</th>
                <th className="px-3 py-3">Issued</th>
                <th className="px-3 py-3">Due date</th>
                <th className="px-3 py-3">Method</th>
                <th className="px-3 py-3 text-right">Amount</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(invoice.id)}
                      onChange={() => toggleInvoice(invoice.id)}
                      aria-label={`Select ${invoice.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button className="font-semibold text-brand-700 hover:underline">
                      {invoice.id}
                    </button>
                    <p className="mt-0.5 text-xs text-muted">
                      Order {invoice.orderId}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {invoice.initials}
                      </span>
                      <span className="font-medium">{invoice.customer}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">{invoice.issued}</td>
                  <td className="px-3 py-3">
                    <span
                      className={
                        invoice.status === "Overdue"
                          ? "font-medium text-rose-600"
                          : ""
                      }
                    >
                      {invoice.due}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-muted">{invoice.method}</td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    <Money amount={invoice.amount} />
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[invoice.status]}>
                      {invoice.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${invoice.id}`}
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

        {filteredInvoices.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No invoices found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredInvoices.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_INVOICES.length}
            </span>{" "}
            invoices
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

      {createInvoiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close create invoice dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setCreateInvoiceOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-invoice-title"
            className="relative w-full max-w-xl rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="create-invoice-title" className="text-lg font-semibold">
                  Create invoice
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Create an invoice for an existing order.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setCreateInvoiceOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setCreateInvoiceOpen(false);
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
                  {MOCK_INVOICES.map((invoice) => (
                    <option key={invoice.id} value={invoice.orderId}>
                      {invoice.orderId} — {invoice.customer}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Customer
                <input
                  required
                  placeholder="Customer name"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Invoice amount
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Due date
                <input
                  required
                  type="date"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Payment method
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Not selected</option>
                  {methods.filter((method) => method !== "Not selected").map((method) => (
                    <option key={method}>{method}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Invoice status
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Draft</option>
                  <option>Sent</option>
                  <option>Paid</option>
                  <option>Overdue</option>
                </select>
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Notes
                <textarea
                  rows={3}
                  placeholder="Optional invoice notes"
                  className="mt-2 w-full resize-none rounded-input border border-line bg-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <div className="flex justify-end gap-2 md:col-span-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setCreateInvoiceOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  <FilePlus2 className="h-4 w-4" />
                  Create invoice
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
