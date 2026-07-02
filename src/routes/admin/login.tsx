import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAdmin } from "@/lib/admin/store";
import logo from "@/assets/fly-hajj-logo.png.asset.json";

export const Route = createFileRoute("/admin/login")({
  component: LoginPage,
});

function LoginPage() {
  const { login, authed } = useAdmin();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@flyhajj.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authed) navigate({ to: "/admin/dashboard" });
  }, [authed, navigate]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (login(email, password)) {
        toast.success("Welcome back");
        navigate({ to: "/admin/dashboard" });
      } else {
        toast.error("Invalid credentials");
      }
      setLoading(false);
    }, 300);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1A1A1A] p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
      >
        <div className="mb-6 flex flex-col items-center">
          <img src={logo.url} alt="Fly Hajj" className="h-14 w-auto" />
          <h1 className="mt-4 text-xl font-bold text-[#1A1A1A]">Admin Login</h1>
          <p className="text-sm text-gray-500">Sign in to manage your site</p>
        </div>
        <label className="mb-3 block">
          <span className="mb-1 block text-sm font-medium text-gray-700">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/30"
            required
          />
        </label>
        <label className="mb-5 block">
          <span className="mb-1 block text-sm font-medium text-gray-700">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/30"
            required
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#C9A227] py-2.5 font-semibold text-black transition hover:bg-[#b08e1f] disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
        <p className="mt-4 text-center text-xs text-gray-400">
          Demo: admin@flyhajj.com / admin123
        </p>
      </form>
    </div>
  );
}