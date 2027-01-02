import { Suspense } from "react";
import { EmployeeRegisterPage } from "@/components/pages/auth/EmployeeRegisterPage";

export default function RegisterRoute() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted">Loading registration form…</div>}>
      <EmployeeRegisterPage />
    </Suspense>
  );
}
