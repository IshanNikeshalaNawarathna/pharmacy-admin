"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  Layers3,
  PackageSearch,
  Pill,
  Plus,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  Upload,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge, type Tone } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Money } from "@/components/data/Money";
import { MOCK_PRODUCTS, type ProductStatus } from "@/mocks/catalogue";

const statusTone: Record<ProductStatus, Tone> = {
  Active: "success",
  "Low stock": "warning",
  "Out of stock": "danger",
  Inactive: "neutral",
};

const tabs = ["All", "Active", "Low stock", "Out of stock"] as const;

export function CataloguePage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [selected, setSelected] = useState<string[]>([]);
  const [exportOpen, setExportOpen] = useState(false);
  const [addMedicineOpen, setAddMedicineOpen] = useState(false);
  const [medicineEntryMode, setMedicineEntryMode] = useState<"manual" | "bulk">("manual");
  const [bulkMedicineFileName, setBulkMedicineFileName] = useState("");

  const categories = Array.from(
    new Set(MOCK_PRODUCTS.map((product) => product.category)),
  );

  const downloadMedicineTemplate = () => {
    const header =
      "Brand Name,Generic Name,Category,Dosage Form,Strength,SKU,Unit Price,Initial Stock,Prescription Required";
    const example =
      "Paracetamol,Paracetamol,Pain relief,Tablet,500mg,PAR-500-TAB,35,200,No";
    const blob = new Blob([[header, example].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "medicine-bulk-upload-template.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const exportCatalogue = (format: "CSV" | "PDF") => {
    if (format === "CSV") {
      const header = "Medicine ID,Name,Generic name,Category,Form,Strength,SKU,Price,Stock,Status";
      const rows = filteredProducts.map((product) =>
        [
          product.id,
          product.name,
          product.genericName,
          product.category,
          product.form,
          product.strength,
          product.sku,
          product.price,
          product.stock,
          product.status,
        ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      );
      const blob = new Blob([[header, ...rows].join("\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "catalogue.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return MOCK_PRODUCTS.filter((product) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active"
          ? product.status === "Active"
          : product.status === activeTab);
      const matchesCategory =
        categoryFilter === "All categories" ||
        product.category === categoryFilter;
      const matchesQuery =
        !normalizedQuery ||
        product.id.toLowerCase().includes(normalizedQuery) ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.genericName.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery);
      return matchesTab && matchesCategory && matchesQuery;
    });
  }, [activeTab, categoryFilter, query]);

  const allVisibleSelected =
    filteredProducts.length > 0 &&
    filteredProducts.every((product) => selected.includes(product.id));

  const toggleAll = () => {
    setSelected((current) =>
      allVisibleSelected
        ? current.filter(
            (id) => !filteredProducts.some((product) => product.id === id),
          )
        : Array.from(
            new Set([
              ...current,
              ...filteredProducts.map((product) => product.id),
            ]),
          ),
    );
  };

  const toggleProduct = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <PageHeader
        title="Catalogue"
        description="Manage medicines, categories, and product information."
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
                    onClick={() => exportCatalogue("CSV")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => exportCatalogue("PDF")}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  >
                    Export as PDF
                  </button>
                </div>
              )}
            </div>
            <Button onClick={() => setAddMedicineOpen(true)}>
              <Plus className="h-4 w-4" />
              Add medicine
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total medicines"
          value="486"
          delta="+18 this month"
          deltaTone="up"
          icon={Pill}
        />
        <StatCard
          label="Active products"
          value="442"
          delta="91% of catalogue"
          icon={PackageSearch}
        />
        <StatCard
          label="Low stock"
          value="24"
          delta="Requires restock"
          deltaTone="down"
          icon={TriangleAlert}
        />
        <StatCard
          label="Categories"
          value="18"
          delta="4 popular categories"
          icon={Layers3}
        />
      </div>

      <Card>
        <div className="border-b border-line">
          <div className="flex gap-1 overflow-x-auto px-4">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? MOCK_PRODUCTS.length
                  : MOCK_PRODUCTS.filter((product) =>
                      tab === "Active"
                        ? product.status === "Active"
                        : product.status === tab,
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
              placeholder="Search medicine, generic name or SKU..."
              className="h-9 w-full rounded-input border border-line bg-surface pl-9 pr-3 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="h-9 appearance-none rounded-input border border-line bg-surface py-0 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                aria-label="Filter by category"
              >
                <option>All categories</option>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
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
                    aria-label="Select all visible medicines"
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                </th>
                <th className="px-3 py-3">Medicine</th>
                <th className="px-3 py-3">Category</th>
                <th className="px-3 py-3">SKU</th>
                <th className="px-3 py-3">Strength</th>
                <th className="px-3 py-3 text-right">Price</th>
                <th className="px-3 py-3 text-right">Stock</th>
                <th className="px-3 py-3">Status</th>
                <th className="w-12 px-3 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="group text-sm transition hover:bg-surface-2/40"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(product.id)}
                      onChange={() => toggleProduct(product.id)}
                      aria-label={`Select ${product.id}`}
                      className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-semibold text-brand-700">
                        {product.initials}
                      </span>
                      <div>
                        <button className="font-semibold text-brand-700 hover:underline">
                          {product.name}
                        </button>
                        <p className="mt-0.5 text-xs text-muted">
                          {product.genericName} · {product.form}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">{product.category}</td>
                  <td className="px-3 py-3 font-medium tabular">
                    {product.sku}
                  </td>
                  <td className="px-3 py-3">{product.strength}</td>
                  <td className="px-3 py-3 text-right font-semibold tabular">
                    <Money amount={product.price} />
                  </td>
                  <td className="px-3 py-3 text-right tabular">
                    {product.stock}
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge tone={statusTone[product.status]}>
                      {product.status}
                    </StatusBadge>
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Actions for ${product.id}`}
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

        {filteredProducts.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="font-medium">No medicines found</p>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-medium text-fg">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-fg">
              {MOCK_PRODUCTS.length}
            </span>{" "}
            medicines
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

      {addMedicineOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close add medicine dialog"
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
            onClick={() => setAddMedicineOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-medicine-title"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-line bg-surface shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="add-medicine-title" className="text-lg font-semibold">
                  Add medicine
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Create a medicine in the active catalogue.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAddMedicineOpen(false)}
                className="rounded-input p-2 text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                setAddMedicineOpen(false);
              }}
            >
              <div className="md:col-span-2 grid grid-cols-2 rounded-input bg-surface-2 p-1">
                <button
                  type="button"
                  onClick={() => setMedicineEntryMode("manual")}
                  className={`h-9 rounded-md text-sm font-medium transition ${
                    medicineEntryMode === "manual"
                      ? "bg-surface text-fg shadow-sm"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  Manual entry
                </button>
                <button
                  type="button"
                  onClick={() => setMedicineEntryMode("bulk")}
                  className={`h-9 rounded-md text-sm font-medium transition ${
                    medicineEntryMode === "bulk"
                      ? "bg-surface text-fg shadow-sm"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  Bulk upload
                </button>
              </div>

              {medicineEntryMode === "bulk" ? (
                <div className="md:col-span-2 rounded-card border border-line bg-surface-2/50 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold">Bulk medicine upload</p>
                      <p className="mt-1 text-xs leading-5 text-muted">
                        Upload an Excel or CSV file to add multiple medicines.
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" type="button" onClick={downloadMedicineTemplate}>
                      <Download className="h-4 w-4" />
                      Download template
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-muted">
                    Required columns: <span className="font-medium text-fg">Brand Name, Generic Name, Category, Dosage Form, Strength, SKU, Unit Price, Initial Stock</span>
                  </p>
                  <label className="mt-3 flex cursor-pointer items-center gap-3 rounded-input border border-dashed border-line bg-surface px-3 py-3 text-sm transition hover:border-brand-600">
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="hidden"
                      onChange={(event) => setBulkMedicineFileName(event.target.files?.[0]?.name ?? "")}
                    />
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Upload className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium">{bulkMedicineFileName || "Choose Excel or CSV file"}</span>
                      <span className="block text-xs text-muted">.xlsx, .xls or .csv · Maximum 10 MB</span>
                    </span>
                  </label>
                </div>
              ) : (
                <>
                  <label className="text-sm font-medium">
                    Brand name
                    <input required placeholder="Medicine name" className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                  </label>
                  <label className="text-sm font-medium">
                    Generic name
                    <input required placeholder="Generic name" className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                  </label>
                  <label className="text-sm font-medium">
                    Category
                    <select required className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" defaultValue="">
                      <option value="" disabled>Select category</option>
                      {categories.map((category) => <option key={category}>{category}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Dosage form
                    <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                      <option>Tablet</option><option>Capsule</option><option>Inhaler</option><option>Liquid</option><option>Injection</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Strength
                    <input required placeholder="e.g. 500mg" className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                  </label>
                  <label className="text-sm font-medium">
                    SKU
                    <input required placeholder="e.g. MED-500-TAB" className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600" />
                  </label>
                  <label className="text-sm font-medium">
                    Unit price
                    <input required type="number" min="0" step="0.01" placeholder="0.00" className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600" />
                  </label>
                  <label className="text-sm font-medium">
                    Initial stock
                    <input type="number" min="0" placeholder="0" className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal tabular focus:outline-none focus:ring-2 focus:ring-brand-600" />
                  </label>
                  <label className="flex items-center gap-3 rounded-input border border-line px-3 py-3 text-sm font-medium md:col-span-2">
                    <input type="checkbox" className="h-4 w-4 rounded border-line accent-[var(--brand-600)]" />
                    Prescription required
                  </label>
                </>
              )}

              <div className="flex justify-end gap-2 md:col-span-2">
                <Button variant="secondary" type="button" onClick={() => setAddMedicineOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={medicineEntryMode === "bulk" && !bulkMedicineFileName}>
                  {medicineEntryMode === "bulk" ? <Upload className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {medicineEntryMode === "bulk" ? "Upload medicines" : "Add medicine"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
