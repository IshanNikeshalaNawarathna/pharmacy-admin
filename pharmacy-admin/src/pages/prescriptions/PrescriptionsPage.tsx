"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Ellipsis,
  FileImage,
  FileText,
  Search,
  SlidersHorizontal,
  Upload,
  X,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  MOCK_PRESCRIPTIONS,
  type PrescriptionStatus,
} from "@/mocks/prescriptions";

const statusTone: Record<PrescriptionStatus, Tone> = {
  Pending: "warning",
  "In review": "info",
  Approved: "success",
  Rejected: "danger",
};

const tabs = ["All", "Pending", "In review", "Approved", "Rejected"] as const;

export function PrescriptionsPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [selected, setSelected] = useState<string[]>([]);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  const filteredPrescriptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_PRESCRIPTIONS.filter((prescription) => {
      const matchesTab =
        activeTab === "All" || prescription.status === activeTab;
      const matchesPriority =
        priorityFilter === "All priorities" ||
        prescription.priority === priorityFilter;
      const matchesQuery =
        !normalizedQuery ||
        prescription.id.toLowerCase().includes(normalizedQuery) ||
        prescription.patient.toLowerCase().includes(normalizedQuery) ||
        prescription.orderId.toLowerCase().includes(normalizedQuery) ||
        prescription.doctor.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesPriority && matchesQuery;
    });
  }, [activeTab, priorityFilter, query]);

  const allVisibleSelected =
    filteredPrescriptions.length > 0 &&
    filteredPrescriptions.every((item) => selected.includes(item.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredPrescriptions.some((item) => item.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredPrescriptions.map((item) => item.id),
            ]),
          ),
    );
  };

  const togglePrescription = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Prescriptions"
        description="Review prescription documents and verify orders."
        actions={
          <>
            <Button variant="secondary" onClick={() => setUploadOpen(true)}>
              <Upload className="h-4 w-4" />
              Upload
            </Button>
            <Button onClick={() => setReviewOpen(true)}>
              <ClipboardCheck className="h-4 w-4" />
              Start review
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Awaiting review"
          value="6"
          delta="2 older than 2 hours"
          deltaTone="down"
          icon={Clock3}
        />
        <StatCard
          label="In review"
          value="3"
          delta="Assigned to pharmacists"
          icon={ClipboardCheck}
        />
        <StatCard
          label="Approved today"
          value="12"
          delta="+20% vs yesterday"
          deltaTone="up"
          icon={CheckCircle2}
        />
        <StatCard
          label="Rejected today"
          value="2"
          delta="Requires clarification"
          deltaTone="down"
          icon={XCircle}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_PRESCRIPTIONS.length
                  : MOCK_PRESCRIPTIONS.filter(
                      (prescription) => prescription.status === tab,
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
              placeholder="Search prescription, patient or order..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by priority"
              >
                <option>All priorities</option>
                <option>Urgent</option>
                <option>Normal</option>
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
                    aria-label="Select all visible prescriptions"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Prescription</th>
                <th className="px-3 py-3">Patient</th>
                <th className="px-3 py-3">Document</th>
                <th className="px-3 py-3">Submitted</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Priority</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredPrescriptions.map((prescription) => (
                <tr
                  key={prescription.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(prescription.id)}
                      onChange={() => togglePrescription(prescription.id)}
                      aria-label={`Select ${prescription.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button className="font-semibold text-brand-700 hover:underline">
                      {prescription.id}
                    </button>
                    <p className="mt-0.5 text-xs text-muted">
                      Order {prescription.orderId}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                        {prescription.initials}
                      </span>
                      <div>
                        <p className="font-medium">{prescription.patient}</p>
                        <p className="mt-0.5 text-xs text-muted">
                          {prescription.doctor}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted">
                        {prescription.fileType === "PDF" ? (
                          <FileText className="h-4 w-4" />
                        ) : (
                          <FileImage className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <p className="max-w-36 truncate font-medium">
                          {prescription.medicine}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          {prescription.fileType}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <p>{prescription.submitted}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {prescription.time}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[prescription.status]}>
                      {prescription.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    {prescription.priority === "Urgent" ? (
                      <StatusBadge tone="danger">Urgent</StatusBadge>
                    ) : (
                      <span className="text-sm text-muted">Normal</span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${prescription.id}`}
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

        {filteredPrescriptions.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No prescriptions found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredPrescriptions.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_PRESCRIPTIONS.length}
            </span>{" "}
            prescriptions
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

      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close upload dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setUploadOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="upload-prescription-title"
            className="relative w-full max-w-lg rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="upload-prescription-title" className="text-lg font-semibold">
                  Upload prescription
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Attach a prescription to a patient order.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setUploadOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="space-y-4 p-5"
              onSubmit={(event) => {
                event.preventDefault();
                setUploadOpen(false);
              }}
            >
              <label className="text-sm font-medium">
                Order
                <input
                  required
                  placeholder="Search or enter order ID"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>
              <label className="block cursor-pointer rounded-card border-2 border-dashed border-line px-5 py-8 text-center transition hover:border-brand-600 hover:bg-brand-50/40">
                <input
                  type="file"
                  accept=".pdf,image/*"
                  className="hidden"
                  required
                />
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Upload className="h-5 w-5" />
                </span>
                <span className="mt-3 block text-sm font-medium">
                  Choose a prescription file
                </span>
                <span className="mt-1 block text-xs text-muted">
                  PDF, JPG or PNG · Maximum 10 MB
                </span>
              </label>
              <label className="block text-sm font-medium">
                Review priority
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Normal</option>
                  <option>Urgent</option>
                </select>
              </label>
              <div className="flex justify-end gap-2">
                <Button variant="secondary" type="button" onClick={() => setUploadOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  <Upload className="h-4 w-4" />
                  Upload prescription
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {reviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close review dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setReviewOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="start-review-title"
            className="relative w-full max-w-md rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="start-review-title" className="text-lg font-semibold">
                  Start prescription review
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Assign documents to the review queue.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setReviewOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <div className="rounded-card border border-line bg-surface-2/60 p-4">
                <p className="text-sm font-medium">
                  {selected.length > 0
                    ? `${selected.length} prescription${selected.length === 1 ? "" : "s"} selected`
                    : "No prescriptions selected"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {selected.length > 0
                    ? "Selected documents will be moved to In review."
                    : "Select prescriptions from the table or review all pending items."}
                </p>
              </div>
              <label className="block text-sm font-medium">
                Assign to
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Asha Dias</option>
                  <option>Malik Fernando</option>
                  <option>Sandun Weerasinghe</option>
                </select>
              </label>
              <div className="flex justify-end gap-2">
                <Button variant="secondary" type="button" onClick={() => setReviewOpen(false)}>
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setActiveTab("In review");
                    setReviewOpen(false);
                  }}
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Start review
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
