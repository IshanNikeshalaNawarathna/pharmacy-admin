import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { DashboardPage } from "@/pages/dashboard/DashboardPage";
import { OrdersPage } from "@/pages/orders/OrdersPage";
import { PrescriptionsPage } from "@/pages/prescriptions/PrescriptionsPage";
import { CustomersPage } from "@/pages/customers/CustomersPage";
import { CataloguePage } from "@/pages/catalogue/CataloguePage";
import { InventoryPage } from "@/pages/inventory/InventoryPage";
import { DeliveryZonesPage } from "@/pages/delivery/DeliveryZonesPage";
import { InvoicesPage } from "@/pages/invoices/InvoicesPage";
import { PaymentsPage } from "@/pages/payments/PaymentsPage";
import { ShipmentsPage } from "@/pages/shipments/ShipmentsPage";
import { UsersPage } from "@/pages/users/UsersPage";
import { ReportsPage } from "@/pages/reports/ReportsPage";
import { SettingsPage } from "@/pages/settings/SettingsPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { EmployeeRegisterPage } from "@/pages/auth/EmployeeRegisterPage";
import { ModulePlaceholder } from "@/pages/module/ModulePlaceholder";
import { NAV_ITEMS } from "@/config/navigation";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/prescriptions" element={<PrescriptionsPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/catalogue" element={<CataloguePage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/delivery" element={<DeliveryZonesPage />} />
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/shipments" element={<ShipmentsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/register" element={<EmployeeRegisterPage />} />
        {NAV_ITEMS.filter((item) => !["/dashboard", "/orders", "/prescriptions", "/customers", "/catalogue", "/inventory", "/delivery", "/invoices", "/payments", "/shipments", "/users", "/reports", "/settings"].includes(item.path)).map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<ModulePlaceholder title={item.label} buildStep={item.buildStep} />}
          />
        ))}
        <Route
          path="*"
          element={
            <ModulePlaceholder title="Page not found" buildStep={0} />
          }
        />
      </Route>
    </Routes>
  );
}
