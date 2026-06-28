import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSession } from "~/utils/auth";
import { createServerFn } from "@tanstack/react-start";
import { Nav } from "~/components/nav";

const loaderFn = createServerFn({ method: "GET" }).handler(async () => {
  const { query } = await import("~/utils/db");
  const user = await getSession();
  if (!user) {
    throw redirect({ to: "/login" });
  }
  if (user.role !== "admin") {
    throw redirect({ to: "/dashboard" });
  }

  const stats = {
    locationsCount: 0,
    servicesCount: 0,
    sitesCount: 0,
    businessesCount: 0,
    leadsCount: 0,
  };

  try {
    const locations = query("SELECT COUNT(*) as count FROM locations");
    stats.locationsCount = (locations[0]?.count as number) ?? 0;
    const services = query("SELECT COUNT(*) as count FROM services");
    stats.servicesCount = (services[0]?.count as number) ?? 0;
    const sites = query("SELECT COUNT(*) as count FROM sites");
    stats.sitesCount = (sites[0]?.count as number) ?? 0;
    const businesses = query("SELECT COUNT(*) as count FROM businesses");
    stats.businessesCount = (businesses[0]?.count as number) ?? 0;
    const leads = query("SELECT COUNT(*) as count FROM leads");
    stats.leadsCount = (leads[0]?.count as number) ?? 0;
  } catch {
    // tables may not have data yet
  }

  return { user, stats };
});

export const Route = createFileRoute("/admin")({
  loader: () => loaderFn(),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { user, stats } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-surface-50">
      <Nav variant="admin" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-surface-900">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-surface-500">
            Welcome back, {user.email}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">Locations</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.locationsCount}</p>
          </div>
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">Services</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.servicesCount}</p>
          </div>
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">Sites</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.sitesCount}</p>
          </div>
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">Businesses</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.businessesCount}</p>
          </div>
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">Total Leads</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.leadsCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
