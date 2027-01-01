"use client";

import { useState } from "react";
import {
  Bell,
  Building2,
  Check,
  Globe2,
  LockKeyhole,
  Save,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/data/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { COUNTRIES } from "@/config/countries";
import { useUiStore } from "@/store/uiStore";

const sections = [
  { id: "organization", label: "Organization", icon: Building2 },
  { id: "regional", label: "Regional", icon: Globe2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: LockKeyhole },
] as const;

export function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<(typeof sections)[number]["id"]>("organization");
  const [saved, setSaved] = useState(false);
  const countryCode = useUiStore((state) => state.countryCode);
  const setCountry = useUiStore((state) => state.setCountry);

  const saveChanges = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <>
      <PageHeader
        title="Settings"
        description="Configure organization details, regional defaults, notifications, and security."
        actions={
          <Button onClick={saveChanges}>
            {saved ? (
              <Check className="h-4 w-4" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saved ? "Saved" : "Save changes"}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <Card className="h-fit p-2">
          <nav className="space-y-1" aria-label="Settings sections">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-input px-3 py-2.5 text-sm font-medium transition ${
                    activeSection === section.id
                      ? "bg-brand-50 text-brand-700"
                      : "text-muted hover:bg-surface-2 hover:text-fg"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </Card>

        <div className="space-y-6">
          {activeSection === "organization" && (
            <Card>
              <div className="border-b border-line px-5 py-4">
                <h2 className="text-base font-semibold">Organization profile</h2>
                <p className="mt-1 text-sm text-muted">
                  Basic information shown on invoices and documents.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
                <label className="text-sm font-medium">
                  Organization name
                  <input
                    defaultValue="PharmaFlow"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium">
                  Legal registration
                  <input
                    defaultValue="PV 12345678"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium md:col-span-2">
                  Registered address
                  <textarea
                    defaultValue="128 Galle Road, Colombo 03, Sri Lanka"
                    rows={3}
                    className="mt-2 w-full resize-none rounded-input border border-line bg-surface px-3 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium">
                  Support email
                  <input
                    type="email"
                    defaultValue="support@pharmaflow.com"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
                <label className="text-sm font-medium">
                  Support phone
                  <input
                    defaultValue="+94 11 234 5678"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </label>
              </div>
            </Card>
          )}

          {activeSection === "regional" && (
            <Card>
              <div className="border-b border-line px-5 py-4">
                <h2 className="text-base font-semibold">Regional preferences</h2>
                <p className="mt-1 text-sm text-muted">
                  Default country, currency, and date formatting.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
                <label className="text-sm font-medium">
                  Active country
                  <select
                    value={countryCode}
                    onChange={(event) => setCountry(event.target.value)}
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name} ({country.currency})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-medium">
                  Timezone
                  <select
                    defaultValue="Asia/Colombo"
                    className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option>Asia/Colombo</option>
                    <option>Asia/Kolkata</option>
                    <option>Europe/London</option>
                    <option>Asia/Dubai</option>
                  </select>
                </label>
              </div>
            </Card>
          )}

          {activeSection === "notifications" && (
            <Card>
              <div className="border-b border-line px-5 py-4">
                <h2 className="text-base font-semibold">Notification rules</h2>
                <p className="mt-1 text-sm text-muted">
                  Choose which operational events require an alert.
                </p>
              </div>
              <div className="divide-y divide-line px-5">
                {[
                  ["New prescription submitted", "Notify when a prescription enters the review queue."],
                  ["Low stock detected", "Alert inventory managers below reorder level."],
                  ["Payment failed", "Notify finance when a payment cannot be collected."],
                  ["Shipment delayed", "Alert support when delivery ETA is missed."],
                ].map(([title, description]) => (
                  <label
                    key={title}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="text-sm font-medium">{title}</p>
                      <p className="mt-0.5 text-sm text-muted">{description}</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 shrink-0 rounded border-line accent-[var(--brand-600)]"
                    />
                  </label>
                ))}
              </div>
            </Card>
          )}

          {activeSection === "security" && (
            <Card>
              <div className="border-b border-line px-5 py-4">
                <h2 className="text-base font-semibold">Security</h2>
                <p className="mt-1 text-sm text-muted">
                  Account protection and session requirements.
                </p>
              </div>
              <div className="divide-y divide-line px-5">
                {[
                  ["Two-factor authentication", "Require 2FA for administrator and pharmacist accounts."],
                  ["Session timeout", "Automatically sign out inactive users after 30 minutes."],
                  ["IP restrictions", "Allow sign-in only from approved office networks."],
                ].map(([title, description]) => (
                  <label
                    key={title}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex gap-3">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                      <div>
                        <p className="text-sm font-medium">{title}</p>
                        <p className="mt-0.5 text-sm text-muted">{description}</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 shrink-0 rounded border-line accent-[var(--brand-600)]"
                    />
                  </label>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
