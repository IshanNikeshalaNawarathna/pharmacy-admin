"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Download,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatMoney } from "@/lib/money";
import { useUiStore } from "@/store/uiStore";
import { MOCK_GRNS, type GrnStatus, type MockGrn, type MockGrnLine } from "@/mocks/grn";

const statusTone: Record<GrnStatus, Tone> = {
  Draft: "neutral",
  Completed: "success",
  Cancelled: "danger",
};

const tabs = ["All", "Draft", "Completed", "Cancelled"] as const;

export function GrnPage() {
  const countryCode = useUiStore((state) => state.countryCode);
  const [records, setRecords] = useState<MockGrn[]>(MOCK_GRNS);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedGrn, setSelectedGrn] = useState<MockGrn | null>(null);
  const [lines, setLines] = useState<MockGrnLine[]>([
    { medicine: "", sku: "", batch: "", quantity: 0, unitCost: 0, expiry: "" },
  ]);

  const filteredGrns = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return records.filter((grn) => {
      const matchesTab = activeTab === "All" || grn.status === activeTab;
      const matchesQuery =
        !normalized ||
        grn.id.toLowerCase().includes(normalized) ||
        grn.purchaseOrder.toLowerCase().includes(normalized) ||
        grn.supplier.toLowerCase().includes(normalized) ||
        grn.supplierInvoice.toLowerCase().includes(normalized);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query, records]);

  const updateLine = (index: number, field: keyof MockGrnLine, value: string) => {
    setLines((current) =>
      current.map((line, lineIndex) => {
        if (lineIndex !== index) return line;
        if (field === "quantity" || field === "unitCost") {
          return { ...line, [field]: Number(value) || 0 };
        }
        return { ...line, [field]: value };
      }),
    );
  };

  const removeLine = (index: number) => {
    setLines((current) => current.filter((_, lineIndex) => lineIndex !== index));
  };

  const exportGrns = () => {
    const header = "GRN,Purchase Order,Supplier,Supplier Invoice,Received Date,Warehouse,Status,Total";
    const rows = filteredGrns.map((grn) =>
      [
        grn.id,
        grn.purchaseOrder,
        grn.supplier,
        grn.supplierInvoice,
        grn.receivedDate,
        grn.warehouse,
        grn.status,
        grn.total,
      ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "goods-received-notes.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const completedValue = records
    .filter((grn) => grn.status === "Completed")
    .reduce((total, grn) => total + grn.total, 0);

  return (
    <>
      <PageHeader
        title="Goods Received Notes"
        description="Record supplier deliveries and received inventory."
        actions={
          <>
            <Button variant="secondary" onClick={exportGrns}>
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Create GRN
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total GRNs" value={String(records.length)} delta="This month" icon={ClipboardCheck} />
        <StatCard label="Completed" value={String(records.filter((grn) => grn.status === "Completed").length)} delta="Stock received" deltaTone="up" icon={CheckCircle2} />
        <StatCard label="Drafts" value={String(records.filter((grn) => grn.status === "Draft").length)} delta="Awaiting completion" icon={Archive} />
        <StatCard label="Received value" value={formatMoney(completedValue, countryCode)} delta="Completed GRNs" icon={ChevronDown} />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count = tab === "All" ? records.length : records.filter((grn) => grn.status === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative shrink-0 px-3 py-4 text-sm font-medium ${activeTab === tab ? "text-brand-700" : "text-muted hover:text-fg"}`}
                >
                  {tab}
                  <span className="ml-1.5 text-xs tabular text-muted">({count})</span>
                  {activeTab === tab && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-600" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-b border-line p-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search GRN, PO, supplier or invoice..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-surface-2 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">GRN</th>
                <th className="px-4 py-3 font-medium">Supplier</th>
                <th className="px-4 py-3 font-medium">Purchase order</th>
                <th className="px-4 py-3 font-medium">Received</th>
                <th className="px-4 py-3 font-medium">Warehouse</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Total</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredGrns.map((grn) => (
                <tr key={grn.id} className="hover:bg-surface-2/50">
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => setSelectedGrn(grn)} className="font-medium text-brand-700 hover:underline">
                      {grn.id}
                    </button>
                    {grn.supplierInvoice && <p className="mt-0.5 text-xs text-muted">{grn.supplierInvoice}</p>}
                  </td>
                  <td className="px-4 py-3 font-medium">{grn.supplier}</td>
                  <td className="px-4 py-3">{grn.purchaseOrder}</td>
                  <td className="px-4 py-3">{grn.receivedDate}</td>
                  <td className="px-4 py-3">{grn.warehouse}</td>
                  <td className="px-4 py-3"><StatusBadge tone={statusTone[grn.status]}>{grn.status}</StatusBadge></td>
                  <td className="px-4 py-3 text-right font-semibold tabular">{formatMoney(grn.total, countryCode)}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedGrn(grn)}>View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredGrns.length === 0 && (
            <div className="p-10 text-center text-sm text-muted">No goods received notes found.</div>
          )}
        </div>
      </Card>

      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close create GRN dialog" className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]" onClick={() => setCreateOpen(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="create-grn-title" className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-card border border-line bg-surface shadow-xl">
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-line bg-surface px-5 py-4">
              <div>
                <h2 id="create-grn-title" className="text-lg font-semibold">Create goods received note</h2>
                <p className="mt-1 text-sm text-muted">Record delivered medicines against a purchase order.</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setCreateOpen(false)} className="rounded-input p-2 text-muted hover:bg-surface-2">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const total = lines.reduce((sum, line) => sum + line.quantity * line.unitCost, 0);
                const nextNumber = 15 + records.filter((grn) => grn.id.startsWith("GRN-2027")).length;
                setRecords((current) => [{
                  id: `GRN-2027-${String(nextNumber).padStart(3, "0")}`,
                  purchaseOrder: String(data.get("purchaseOrder")),
                  supplier: String(data.get("supplier")),
                  supplierInvoice: String(data.get("supplierInvoice") || ""),
                  receivedDate: new Date(`${String(data.get("receivedDate"))}T00:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
                  warehouse: String(data.get("warehouse")),
                  status: String(data.get("status")) as GrnStatus,
                  createdBy: "Asha Dias",
                  total,
                  lines,
                }, ...current]);
                setLines([{ medicine: "", sku: "", batch: "", quantity: 0, unitCost: 0, expiry: "" }]);
                setCreateOpen(false);
              }}
              className="p-5"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <label className="text-sm font-medium">Supplier
                  <input name="supplier" required placeholder="Supplier name" className="mt-2 h-10 w-full rounded-input border border-line px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                </label>
                <label className="text-sm font-medium">Purchase order
                  <input name="purchaseOrder" required placeholder="PO-2027-000" className="mt-2 h-10 w-full rounded-input border border-line px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                </label>
                <label className="text-sm font-medium">Supplier invoice
                  <input name="supplierInvoice" placeholder="Invoice number" className="mt-2 h-10 w-full rounded-input border border-line px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                </label>
                <label className="text-sm font-medium">Received date
                  <input name="receivedDate" required type="date" defaultValue="2027-01-02" className="mt-2 h-10 w-full rounded-input border border-line px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                </label>
                <label className="text-sm font-medium">Warehouse
                  <select name="warehouse" className="mt-2 h-10 w-full rounded-input border border-line px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                    <option>Main Warehouse</option>
                    <option>Colombo Branch</option>
                    <option>Kandy Branch</option>
                  </select>
                </label>
                <label className="text-sm font-medium">Status
                  <select name="status" className="mt-2 h-10 w-full rounded-input border border-line px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                    <option>Draft</option>
                    <option>Completed</option>
                  </select>
                </label>
              </div>

              <div className="mt-6 overflow-hidden rounded-card border border-line">
                <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-3">
                  <p className="text-sm font-semibold">Received items</p>
                  <Button size="sm" variant="secondary" type="button" onClick={() => setLines((current) => [...current, { medicine: "", sku: "", batch: "", quantity: 0, unitCost: 0, expiry: "" }])}>
                    <Plus className="h-4 w-4" /> Add item
                  </Button>
                </div>
                <div className="divide-y divide-line">
                  {lines.map((line, index) => (
                    <div key={index} className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_0.7fr_0.8fr_1fr_40px]">
                      {([
                        ["Medicine", "medicine", "text"],
                        ["SKU", "sku", "text"],
                        ["Batch", "batch", "text"],
                        ["Quantity", "quantity", "number"],
                        ["Unit cost", "unitCost", "number"],
                        ["Expiry", "expiry", "text"],
                      ] as const).map(([label, field, type]) => (
                        <label key={field} className="text-xs font-medium text-muted">
                          {label}
                          <input
                            required
                            type={type}
                            value={line[field]}
                            min={type === "number" ? 0 : undefined}
                            placeholder={field === "expiry" ? "Jan 2029" : ""}
                            onChange={(event) => updateLine(index, field, event.target.value)}
                            className="mt-1 h-9 w-full rounded-input border border-line px-2 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-brand-600"
                          />
                        </label>
                      ))}
                      <button type="button" aria-label="Remove item" onClick={() => removeLine(index)} disabled={lines.length === 1} className="mt-5 flex h-9 w-9 items-center justify-center rounded-input text-muted hover:bg-rose-50 hover:text-rose-700 disabled:opacity-40">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
                <Button
                  type="submit"
                >
                  <ClipboardCheck className="h-4 w-4" /> Save GRN
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedGrn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close GRN details" className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]" onClick={() => setSelectedGrn(null)} />
          <div role="dialog" aria-modal="true" aria-labelledby="grn-detail-title" className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-card border border-line bg-surface shadow-xl">
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="grn-detail-title" className="text-lg font-semibold">{selectedGrn.id}</h2>
                <p className="mt-1 text-sm text-muted">{selectedGrn.purchaseOrder} · {selectedGrn.supplier}</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setSelectedGrn(null)} className="rounded-input p-2 text-muted hover:bg-surface-2"><X className="h-4 w-4" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4 p-5 text-sm md:grid-cols-4">
              <div><p className="text-muted">Received date</p><p className="mt-1 font-medium">{selectedGrn.receivedDate}</p></div>
              <div><p className="text-muted">Warehouse</p><p className="mt-1 font-medium">{selectedGrn.warehouse}</p></div>
              <div><p className="text-muted">Created by</p><p className="mt-1 font-medium">{selectedGrn.createdBy}</p></div>
              <div><p className="text-muted">Status</p><div className="mt-1"><StatusBadge tone={statusTone[selectedGrn.status]}>{selectedGrn.status}</StatusBadge></div></div>
            </div>
            <div className="mx-5 mb-5 overflow-x-auto rounded-card border border-line">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-surface-2 text-xs text-muted"><tr><th className="px-4 py-3">Medicine</th><th className="px-4 py-3">Batch</th><th className="px-4 py-3">Expiry</th><th className="px-4 py-3 text-right">Qty</th><th className="px-4 py-3 text-right">Unit cost</th><th className="px-4 py-3 text-right">Amount</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {selectedGrn.lines.map((line, index) => (
                    <tr key={`${line.sku}-${index}`}><td className="px-4 py-3"><p className="font-medium">{line.medicine}</p><p className="text-xs text-muted">{line.sku}</p></td><td className="px-4 py-3">{line.batch}</td><td className="px-4 py-3">{line.expiry}</td><td className="px-4 py-3 text-right tabular">{line.quantity}</td><td className="px-4 py-3 text-right tabular">{formatMoney(line.unitCost, countryCode)}</td><td className="px-4 py-3 text-right font-medium tabular">{formatMoney(line.quantity * line.unitCost, countryCode)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end border-t border-line px-5 py-4"><p className="text-sm text-muted">GRN total <span className="ml-3 text-lg font-semibold text-fg">{formatMoney(selectedGrn.total, countryCode)}</span></p></div>
          </div>
        </div>
      )}
    </>
  );
}
