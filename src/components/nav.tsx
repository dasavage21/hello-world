import { Link, useNavigate } from "@tanstack/react-router";
import { getSession, logoutFn } from "~/utils/auth";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";

const getNavSession = createServerFn({ method: "GET" }).handler(async () => {
  return await getSession();
});

interface NavProps {
  variant: "dashboard" | "admin";
}

export function Nav({ variant }: NavProps) {
  const [user, setUser] = useState<Awaited<ReturnType<typeof getNavSession>> | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getNavSession().then((u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  const handleLogout = async () => {
    await logoutFn();
    navigate({ to: "/" });
  };

  const linkClass = "text-sm font-medium text-surface-600 hover:text-surface-900 transition-colors";
  const btnClass = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-surface-600 hover:bg-surface-100 hover:text-surface-900 transition-colors";

  if (variant === "dashboard") {
    return (
      <nav className="border-b border-surface-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="text-xl font-bold text-surface-900">
              LeadLocal
            </Link>
            <div className="hidden items-center gap-6 md:flex">
              <Link to="/dashboard" className={linkClass}>Overview</Link>
              <Link to="/dashboard" className={linkClass}>Leads</Link>
              <Link to="/dashboard" className={linkClass}>Sites</Link>
              <Link to="/dashboard" className={linkClass}>Settings</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-surface-500">
              {user?.email ?? ""}
            </span>
            <button type="button" onClick={handleLogout} className={btnClass}>
              Sign out
            </button>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="border-b border-surface-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/admin" className="text-xl font-bold text-surface-900">
            LeadLocal Admin
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            <Link to="/admin" className={linkClass}>Dashboard</Link>
            <Link to="/admin" className={linkClass}>Locations</Link>
            <Link to="/admin" className={linkClass}>Services</Link>
            <Link to="/admin" className={linkClass}>Sites</Link>
            <Link to="/admin" className={linkClass}>Businesses</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-surface-500">
            {user?.email ?? ""}
          </span>
          <button type="button" onClick={handleLogout} className={btnClass}>
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}
