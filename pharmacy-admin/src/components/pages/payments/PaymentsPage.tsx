"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  CircleDollarSign,
  Clock3,
  RotateCcw,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  WalletCards,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import { MOCK_PAYMENTS, type PaymentStatus } from "@/mocks/payments";

const statusTone: Record<PaymentStatus, Tone> = {
  Completed: "success",
  Pending: "warning",
  Failed: "danger",
  Refunded: "neutral",
};

const tabs = ["All", "Completed", "Pending", "Failed", "Refunded"] as const;

export function PaymentsPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [methodFilter, setMethodFilter] = useState("All methods");
  const [selected, setSelected] = useState<string[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const [recordPaymentOpen, setRecordPaymentOpen] = useState(false);

  const methods = Array.from(
    new Set(MOCK_PAYMENTS.map((payment) => payment.method)),
  );

  const exportPayments = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Payment ID,Invoice ID,Customer,Date,Method,Reference,Amount,Status";
      const rows = filteredPayments.map((payment) =>
        [
          payment.id,
          payment.invoiceId,
          payment.customer,
          `${payment.date} ${payment.time}`,
          payment.method,
          payment.reference,
          payment.amount,
          payment.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "payments.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const filteredPayments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_PAYMENTS.filter((payment) => {
      const matchesTab =
        activeTab === "All" || payment.status === activeTab;
      const matchesMethod =
        methodFilter === "All methods" || payment.method === methodFilter;
      const matchesQuery =
        !normalizedQuery ||
        payment.id.toLowerCase().includes(normalizedQuery) ||
        payment.invoiceId.toLowerCase().includes(normalizedQuery) ||
        payment.customer.toLowerCase().includes(normalizedQuery) ||
        payment.reference.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesMethod && matchesQuery;
    });
  }, [activeTab, methodFilter, query]);

  const allVisibleSelected =
    filteredPayments.length > 0 &&
    filteredPayments.every((payment) => selected.includes(payment.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredPayments.some((payment) => payment.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredPayments.map((payment) => payment.id),
            ]),
          ),
    );
  };

  const togglePayment = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Payments"
        description="Monitor transactions, refunds, and payment reconciliation."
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
                    onClick={() => exportPayments("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportPayments("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setRecordPaymentOpen(true)}>
              <CircleDollarSign className="h-4 w-4" />
              Record payment
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Collected today"
          value="LKR 48,680"
          delta="+18% vs yesterday"
          deltaTone="up"
          icon={WalletCards}
        />
        <StatCard
          label="Pending"
          value="LKR 12,450"
          delta="3 transactions"
          icon={Clock3}
        />
        <StatCard
          label="Refunded"
          value="LKR 9,320"
          delta="1 this week"
          icon={RotateCcw}
        />
        <StatCard
          label="Failed"
          value="LKR 5,450"
          delta="Requires review"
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
                  ? MOCK_PAYMENTS.length
                  : MOCK_PAYMENTS.filter(
                      (payment) => payment.status === tab,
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
              placeholder="Search payment, invoice or customer..."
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
                    aria-label="Select all visible payments"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Payment</th>
                <th className="px-3 py-3">Customer</th>
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Method</th>
                <th className="px-3 py-3">Reference</th>
                <th className="px-3 py-3 text-right">Amount</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(payment.id)}
                      onChange={() => togglePayment(payment.id)}
                      aria-label={`Select ${payment.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button className="font-semibold text-brand-700 hover:underline">
                      {payment.id}
                    </button>
                    <p className="mt-0.5 text-xs text-muted">
                      {payment.invoiceId}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {payment.initials}
                      </span>
                      <span className="font-medium">{payment.customer}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p>{payment.date}</p>
                    <p className="mt-0.5 text-xs text-muted">{payment.time}</p>
                  </td>
                  <td className="px-3 py-3 text-muted">{payment.method}</td>
                  <td className="px-3 py-3 font-medium tabular">
                    {payment.reference}
                  </td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    <Money amount={payment.amount} />
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[payment.status]}>
                      {payment.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${payment.id}`}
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

        {filteredPayments.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No payments found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredPayments.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_PAYMENTS.length}
            </span>{" "}
            payments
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

      {recordPaymentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close record payment dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setRecordPaymentOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="record-payment-title"
            className="relative w-full max-w-xl rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="record-payment-title" className="text-lg font-semibold">
                  Record payment
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Add a payment or reconciliation transaction.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setRecordPaymentOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setRecordPaymentOpen(false);
              }}
            >
              <label className="text-sm font-medium">
                Invoice
                <select
                  required
                  defaultValue=""
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  <option value="" disabled>
                    Select invoice
                  </option>
                  {MOCK_PAYMENTS.map((payment) => (
                    <option key={payment.id} value={payment.invoiceId}>
                      {payment.invoiceId} — {payment.customer}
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
                Amount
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
                Payment method
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  {methods.map((method) => (
                    <option key={method}>{method}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Transaction reference
                <input
                  required
                  placeholder="e.g. CH-88420-1"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium">
                Payment date
                <input
                  required
                  type="date"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Status
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Completed</option>
                  <option>Pending</option>
                  <option>Failed</option>
                  <option>Refunded</option>
                </select>
              </label>
              <label className="text-sm font-medium md:col-span-2">
                Notes
                <textarea
                  rows={3}
                  placeholder="Optional reconciliation notes"
                  className="mt-2 w-full resize-none rounded-input border border-line bg-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <div className="flex justify-end gap-2 md:col-span-2">
                <Button
                  variant="secondary"
                  type="button"
                  onClick={() => setRecordPaymentOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  <CircleDollarSign className="h-4 w-4" />
                  Record payment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
