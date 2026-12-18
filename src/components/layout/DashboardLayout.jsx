import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import MobileNavigation from "../navigation/MobileNavigation";

export default function DashboardLayout() {
  return (
    <div className="min-h-svh bg-bg text-fg">
      <AppHeader />

      <main className="container-page layout-main-pad pt-5 md:pt-8 md:pb-12">
        <Outlet />
      </main>

      <MobileNavigation />
    </div>
  );
}
