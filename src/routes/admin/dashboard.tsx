import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, MessageSquare, GalleryHorizontal, Mail, ArrowRight } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdmin } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { data } = useAdmin();
  const stats = [
    { label: "Total Packages", value: data.packages.length, icon: Package, to: "/admin/packages" },
    { label: "Total Testimonials", value: data.testimonials.length, icon: MessageSquare, to: "/admin/testimonials" },
    { label: "Gallery Images", value: data.galleryImages.length, icon: GalleryHorizontal, to: "/admin/gallery" },
    { label: "Contact Submissions", value: data.submissions.length, icon: Mail, to: "/admin/submissions" },
  ];
  const recent = data.submissions.slice(0, 5);

  return (
    <AdminShell title="Dashboard">
      <div className="mb-6 rounded-xl bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] p-6 text-white">
        <h2 className="text-xl font-semibold">Welcome back, Admin</h2>
        <p className="mt-1 text-sm text-white/70">Manage your Fly Hajj website content here.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} to={s.to} className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="mt-1 text-3xl font-bold text-[#1A1A1A]">{s.value}</p>
                </div>
                <div className="rounded-lg bg-[#C9A227]/10 p-3 text-[#C9A227]">
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { to: "/admin/hero", label: "Manage Hero" },
          { to: "/admin/packages", label: "Edit Packages" },
          { to: "/admin/gallery", label: "Add Images" },
          { to: "/admin/settings", label: "Site Settings" },
        ].map((q) => (
          <Link
            key={q.to}
            to={q.to}
            className="flex items-center justify-between rounded-lg bg-[#C9A227] px-4 py-3 text-sm font-semibold text-black hover:bg-[#b08e1f]"
          >
            {q.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-[#1A1A1A]">Recent Submissions</h3>
          <Link to="/admin/submissions" className="text-sm font-medium text-[#C9A227] hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase text-gray-500">
              <tr><th className="py-2">Name</th><th>Email</th><th>Subject</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {recent.map((s) => (
                <tr key={s.id} className="border-t hover:bg-gray-50">
                  <td className="py-2 font-medium">{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.subject}</td>
                  <td>{s.date}</td>
                  <td>
                    <span className={`rounded-full px-2 py-0.5 text-xs ${s.read ? "bg-gray-100 text-gray-600" : "bg-[#C9A227]/20 text-[#8a6c10]"}`}>
                      {s.read ? "Read" : "Unread"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-gray-400">Connect to Laravel API later</p>
    </AdminShell>
  );
}