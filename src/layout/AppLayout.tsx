import { Outlet } from "react-router-dom";
import AppNavbar from "../components/common/AppNavbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppNavbar />
      <main>
        <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
