"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function EmployeeRegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [registered, setRegistered] = useState(false);
  const fromUsers = searchParams.get("from") === "users";
  const returnPath = fromUsers ? "/users" : "/dashboard";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRegistered(true);
  };

  return (
    <main className="mx-auto max-w-3xl text-fg">
      <div className="w-full">
          <div className="rounded-card border border-line bg-surface shadow-sm">
            <div className="border-b border-line px-6 py-5">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
                Employee account
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                Register employee
              </h1>
              <p className="mt-1 text-sm text-muted">
                Create a staff account and assign its workspace role.
              </p>
            </div>

            {registered ? (
              <div className="px-6 py-12 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h2 className="mt-5 text-xl font-semibold">
                  Employee registered successfully
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                  The employee account has been created. An activation email
                  can be sent before the employee signs in.
                </p>
                <Button
                  type="button"
                  className="mt-6"
                  onClick={() => router.push(returnPath)}
                >
                  {fromUsers ? "Back to users" : "Back to dashboard"}
                </Button>
              </div>
            ) : (
            <form
              className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2"
              onSubmit={handleSubmit}
            >
              <label className="text-sm font-medium">
                First name
                <div className="relative mt-2">
                  <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    required
                    placeholder="Asha"
                    className="h-10 w-full rounded-input border border-line bg-surface pl-10 pr-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </label>

              <label className="text-sm font-medium">
                Last name
                <input
                  required
                  placeholder="Dias"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>

              <label className="text-sm font-medium md:col-span-2">
                Work email
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type="email"
                    placeholder="employee@pharmaflow.com"
                    className="h-10 w-full rounded-input border border-line bg-surface pl-10 pr-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </label>

              <label className="text-sm font-medium">
                Employee ID
                <input
                  required
                  placeholder="USR-107"
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </label>

              <label className="text-sm font-medium">
                Department
                <select
                  required
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  <option value="">Select department</option>
                  <option>Clinical operations</option>
                  <option>Warehouse</option>
                  <option>Finance</option>
                  <option>Customer care</option>
                  <option>Management</option>
                </select>
              </label>

              <label className="text-sm font-medium">
                Role
                <select
                  required
                  className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                >
                  <option value="">Select role</option>
                  <option>Administrator</option>
                  <option>Pharmacist</option>
                  <option>Inventory manager</option>
                  <option>Accounts</option>
                  <option>Support</option>
                </select>
              </label>

              <label className="text-sm font-medium">
                Account status
                <select className="mt-2 h-10 w-full rounded-input border border-line bg-surface px-3 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600">
                  <option>Active</option>
                  <option>Invited</option>
                  <option>Suspended</option>
                </select>
              </label>

              <label className="text-sm font-medium md:col-span-2">
                Temporary password
                <div className="relative mt-2">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    minLength={8}
                    placeholder="Minimum 8 characters"
                    className="h-10 w-full rounded-input border border-line bg-surface pl-10 pr-11 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-input p-1.5 text-muted hover:bg-surface-2 hover:text-fg"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </label>

              <label className="flex items-start gap-3 rounded-input border border-line px-3 py-3 text-sm md:col-span-2">
                <input
                  required
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                />
                <span>
                  Send an account activation email and require password change
                  after the employee's first sign-in.
                </span>
              </label>

              <div className="flex items-center justify-between gap-3 md:col-span-2">
                <button
                  type="button"
                  onClick={() => router.push(returnPath)}
                  className="text-sm font-medium text-brand-700 hover:underline"
                >
                  Back
                </button>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => router.push(returnPath)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Register employee</Button>
                </div>
              </div>
            </form>
            )}
          </div>
      </div>
    </main>
  );
}

