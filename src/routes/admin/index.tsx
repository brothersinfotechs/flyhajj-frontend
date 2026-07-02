import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/")({
  component: AdminIndex,
});

function AdminIndex() {
  const { authed } = useAdmin();
  return <Navigate to={authed ? "/admin/dashboard" : "/admin/login"} />;
}