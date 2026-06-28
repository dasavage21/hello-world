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

  const stats = {
    leadsCount: 0,
    newLeadsCount: 0,
  };

  try {
    const leads = query("SELECT COUNT(*) as count FROM leads");
    stats.leadsCount = (leads[0]?.count as number) ?? 0;

    const newLeads = query("SELECT COUNT(*) as count FROM leads WHERE status = 'new'");
    stats.newLeadsCount = (newLeads[0]?.count as number) ?? 0;
  } catch {
    // tables may not have data yet
  }

  return { user, stats };
});

export const Route = createFileRoute("/dashboard")({
  loader: () => loaderFn(),
  component: DashboardHome,
});

function DashboardHome() {
  const { user, stats } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-surface-50">
      <Nav variant="dashboard" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-surface-900">Dashboard</h1>
          <p className="mt-1 text-sm text-surface-500">
            Welcome back, {user.email}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">Your Leads</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.leadsCount}</p>
          </div>
          <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-surface-500">New Leads</p>
            <p className="mt-2 text-3xl font-bold text-surface-900">{stats.newLeadsCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
