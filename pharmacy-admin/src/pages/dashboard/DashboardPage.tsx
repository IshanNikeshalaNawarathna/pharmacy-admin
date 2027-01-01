"use client";

import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import {
  ArrowRight,
  ClipboardCheck,
  CreditCard,
  PackageCheck,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { StatCard } from "@/components/data/StatCard";
import { StatusBadge } from "@/components/data/StatusBadge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatMoney } from "@/lib/money";
import { useUiStore } from "@/store/uiStore";
import { ORDERS_LAST_7_DAYS, REVENUE_BY_COUNTRY } from "@/mocks/dashboard";

export function DashboardPage() {
  const countryCode = useUiStore((s) => s.countryCode);
  const revenue = REVENUE_BY_COUNTRY[countryCode] ?? 0;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Today's order activity and revenue for the selected country."
        actions={
          <Button variant="secondary">
            View reports
            <ArrowRight className="h-4 w-4" />
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Orders today" value="24" delta="+12% vs yesterday" deltaTone="up" icon={ShoppingBag} />
        <StatCard label="Awaiting prescription review" value="6" delta="2 older than 2 hours" deltaTone="down" icon={ClipboardCheck} />
        <StatCard label="Unpaid invoices" value="9" delta="Payment links sent" icon={CreditCard} />
        <StatCard
          label="Revenue (month to date)"
          value={formatMoney(revenue, countryCode)}
          delta="+8% vs last month"
          deltaTone="up"
          icon={Wallet}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.75fr)]">
        <Card className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold">Orders, last 7 days</h2>
              <p className="mt-1 text-sm text-muted">Daily order volume</p>
            </div>
            <StatusBadge tone="success">+16.4%</StatusBadge>
          </div>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ORDERS_LAST_7_DAYS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.25} vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} width={32} />
                <Tooltip
                  cursor={{ fill: "rgba(148,163,184,0.12)" }}
                  formatter={(value) => [`${value} orders`, "Orders"]}
                />
                <Bar dataKey="orders" fill="#0f766e" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Operations</h2>
              <p className="mt-1 text-sm text-muted">Today’s live queue</p>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
          </div>

          <div className="mt-5 space-y-1">
            {[
              { label: "Ready to pack", value: "8", icon: PackageCheck, tone: "success" as const },
              { label: "Awaiting pickup", value: "5", icon: Truck, tone: "warning" as const },
              { label: "Payment review", value: "9", icon: CreditCard, tone: "info" as const },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-input px-2 py-3 text-left transition hover:bg-surface-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 text-sm font-medium">{item.label}</span>
                  <StatusBadge tone={item.tone}>{item.value}</StatusBadge>
                  <ArrowRight className="h-4 w-4 text-muted" />
                </button>
              );
            })}
          </div>

          <Button variant="secondary" className="mt-4 w-full">
            Open order queue
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>
      </div>

      <Card className="mt-6">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 className="text-base font-semibold">Recent activity</h2>
            <p className="mt-1 text-sm text-muted">Latest order and pharmacy updates</p>
          </div>
          <Button variant="ghost" size="sm">
            View all
          </Button>
        </div>
        <div className="divide-y divide-line">
          {[
            ["ORD-1048", "Prescription review required", "Nimal Perera", "7:32 PM", "warning" as const],
            ["ORD-1047", "Payment completed", "Samantha Fernando", "6:48 PM", "success" as const],
            ["ORD-1046", "Ready for packing", "Amal Silva", "5:21 PM", "info" as const],
          ].map(([id, activity, customer, time, tone]) => (
            <div key={id} className="flex items-center gap-3 px-5 py-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                {String(customer).split(" ").map((part) => part[0]).join("")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{activity}</p>
                <p className="mt-0.5 text-xs text-muted">{customer} · {id}</p>
              </div>
              <StatusBadge tone={tone as "success" | "warning" | "info"}>{time}</StatusBadge>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
