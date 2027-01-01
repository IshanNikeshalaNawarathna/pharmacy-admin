"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[#f4f7f7] text-fg">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden bg-brand-600 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border-[44px] border-white" />
            <div className="absolute bottom-[-180px] right-[-120px] h-[480px] w-[480px] rounded-full border-[70px] border-white" />
          </div>

          <div className="relative z-10 flex items-center gap-3 px-12 pt-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-brand-700 shadow-sm">
              P
            </span>
            <span className="text-xl font-semibold text-white">PharmaFlow</span>
          </div>

          <div className="relative z-10 px-12 pb-16">
            <div className="max-w-xl">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <LockKeyhole className="h-6 w-6" />
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-white">
                Pharmacy operations,
                <br />
                all in one place.
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-teal-50">
                Manage orders, prescriptions, inventory, payments, and deliveries
                from one secure workspace.
              </p>
            </div>
          </div>

          <p className="relative z-10 px-12 pb-8 text-sm text-teal-100">
            © 2027 PharmaFlow. All rights reserved.
          </p>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
                P
              </span>
              <span className="text-xl font-semibold">PharmaFlow</span>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
                Staff access
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Welcome back
              </h2>
              <p className="mt-2 text-sm text-muted">
                Sign in to continue to your PharmaFlow workspace.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <label className="block text-sm font-medium">
                Email address
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type="email"
                    defaultValue="asha.dias@pharmaflow.com"
                    autoComplete="email"
                    className="h-11 w-full rounded-input border border-line bg-white pl-10 pr-3 text-sm font-normal shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                  />
                </div>
              </label>

              <label className="block text-sm font-medium">
                Password
                <div className="relative mt-2">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    defaultValue="pharmaflow"
                    autoComplete="current-password"
                    className="h-11 w-full rounded-input border border-line bg-white pl-10 pr-11 text-sm font-normal shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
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

              <div className="flex items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="h-4 w-4 rounded border-line accent-[var(--brand-600)]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-sm font-medium text-brand-700 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <Button type="submit" className="h-11 w-full">
                Sign in
              </Button>
            </form>

            <p className="mt-8 text-center text-xs text-muted">
              Protected by PharmaFlow secure access
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
