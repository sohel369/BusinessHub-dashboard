import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  LayoutDashboard,
  TrendingUp,
  Package,
  FileText,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Shield,
  Lock,
  Bell,
  Search as SearchIcon,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { signOut } from "firebase/auth";

const navigation = [
  { name: "Live Operations", href: "/", icon: LayoutDashboard, roles: ["admin", "sales", "warehouse"], section: "standard" },
  { name: "Sales Pipeline", href: "/sales", icon: TrendingUp, roles: ["admin", "sales", "warehouse"], section: "standard" },
  { name: "Inventory Hub", href: "/inventory", icon: Package, roles: ["admin", "sales", "warehouse"], section: "standard" },
  { name: "Financial Ledger", href: "/invoices", icon: FileText, roles: ["admin", "sales", "warehouse"], section: "standard" },
  { name: "Advanced Reports", href: "/reports", icon: Activity, roles: ["admin", "sales", "warehouse"], section: "standard" },
  { name: "Client Database", href: "/customers", icon: Users, roles: ["admin", "sales", "warehouse"], section: "standard" },
  { name: "Admin Control", href: "/admin", icon: Shield, roles: ["admin"], section: "admin" },
  { name: "User Access", href: "/users", icon: ShieldCheck, roles: ["admin"], section: "admin" },
  { name: "System Config", href: "/settings", icon: Settings, roles: ["admin"], section: "admin" },
];

export default function CRMLayout({ children }: { children?: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>("admin");
  const [userName, setUserName] = useState<string>("Admin");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const email = user.email || "";
        let role = "sales";
        if (email.includes("admin")) role = "admin";
        if (email.includes("warehouse")) role = "warehouse";

        setUserRole(role);
        setUserName(user.displayName || email.split("@")[0]);
        localStorage.setItem("business_hub_token", user.uid);
        localStorage.setItem("user_role", role);
        localStorage.setItem("user_name", user.displayName || email.split("@")[0]);
      } else {
        if (location.pathname !== "/login") {
          navigate("/login");
        }
      }
    });

    return () => unsubscribe();
  }, [navigate, location.pathname]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.clear();
      toast.info("Terminating Secure Session...");
      navigate("/login");
    } catch (error) {
      console.error(error);
      localStorage.clear();
      navigate("/login");
    }
  };

  const filteredNav = navigation.filter(item => item.roles.includes(userRole));

  return (
    <div className="flex min-h-screen w-full bg-[#f8fafc] dark:bg-slate-950 font-sans selection:bg-accent/30">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/60 md:hidden backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] flex w-72 flex-col bg-slate-900 text-slate-300 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) md:relative md:translate-x-0 border-r border-slate-800/50 ${sidebarOpen ? "translate-x-0 shadow-2xl shadow-black/50" : "-translate-x-full"
          }`}
      >
        {/* Logo Section */}
        <div className="flex h-20 items-center justify-between px-8 border-b border-slate-800/50 bg-slate-900/50">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-2xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20 transition-transform hover:scale-105 active:scale-95 group">
              <TrendingUp className="h-6 w-6 text-accent-foreground group-hover:rotate-12 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-white leading-none">BusinessHub</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Enterprise Core</span>
            </div>
          </div>
          <button
            className="md:hidden text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded-lg transition-all"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 px-4 py-8 space-y-8 overflow-y-auto scrollbar-hide">
          {/* Main Modules */}
          <div className="space-y-1.5">
            <div className="px-4 mb-4 text-[11px] font-black uppercase tracking-[0.2em] text-slate-600">
              Operational Modules
            </div>
            {navigation.filter(item => item.section === "standard" && item.roles.includes(userRole)).map((item) => {
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-bold tracking-tight transition-all duration-300 group ${active
                    ? "bg-accent/15 text-accent shadow-sm"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
                    }`}
                >
                  <div className={`transition-transform duration-300 group-hover:scale-110 ${active ? "animate-pulse" : ""}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  {item.name}
                  {active && (
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-accent shadow-sm shadow-accent/50" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Admin Suite - Separated UI Section */}
          {(userRole === 'admin') && (
            <div className="space-y-1.5 pt-4">
              <div className="px-4 mb-4 text-[11px] font-black uppercase tracking-[0.2em] text-rose-500 flex items-center gap-2">
                <Lock className="h-3 w-3" />
                Governance & Control
              </div>
              {navigation.filter(item => item.section === "admin").map((item) => {
                const active = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-bold tracking-tight transition-all duration-300 group ${active
                      ? "bg-rose-500/15 text-rose-500 shadow-sm"
                      : "text-slate-500 hover:bg-rose-500/5 hover:text-rose-400"
                      }`}
                  >
                    <div className={`transition-transform duration-300 group-hover:scale-110`}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    {item.name}
                  </Link>
                );
              })}
            </div>
          )}
        </nav>

        {/* User Workspace Section */}
        <div className="mt-auto p-6 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800/50">
          <div className="flex items-center gap-4 p-4 rounded-3xl bg-slate-800/40 border border-slate-700/30 group hover:bg-slate-800/60 transition-all duration-300">
            <div className="relative">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center text-white text-sm font-black shadow-xl group-hover:rotate-3 transition-transform">
                {userName.substring(0, 2).toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-slate-900 z-10" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black tracking-tight text-white group-hover:text-accent transition-colors truncate">{userName}</p>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-wider truncate">{userRole} AUTHENTICATED</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl text-slate-500 hover:bg-rose-500/10 hover:text-rose-500 transition-all active:scale-90"
              title="Terminate Secure Tunnel"
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0 transition-all duration-500">
        {/* Superior Header */}
        <header className="sticky top-0 z-50 flex h-20 items-center justify-between gap-4 border-b border-slate-200/50 bg-[#f8fafc]/80 dark:bg-slate-950/80 backdrop-blur-2xl px-8 md:px-12">
          <button
            className="md:hidden p-3 -ml-3 text-slate-500 hover:bg-slate-100 rounded-2xl transition-all"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="hidden md:flex items-center gap-3 relative group">
            <SearchIcon className="h-4 w-4 text-slate-400 absolute left-4 group-focus-within:text-accent transition-colors" />
            <input
              type="text"
              placeholder="Search global records..."
              className="h-10 w-64 pl-11 rounded-2xl bg-slate-100/50 border-none text-xs font-bold text-slate-600 focus:ring-2 focus:ring-accent/20 focus:w-80 transition-all outline-none"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Session Pulse</span>
              <span className="text-xs font-bold text-slate-700 mt-1">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
            </div>

            <div className="h-10 w-[1px] bg-slate-200 hidden sm:block" />

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200 shadow-inner">
                {['admin', 'sales', 'warehouse'].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                        setUserRole(r);
                        localStorage.setItem('user_role', r);
                        toast.success(`Simulating ${r.toUpperCase()} Perspective`, {
                            description: "Interface components and data access layers updated."
                        });
                        if (r === 'admin') navigate("/");
                    }}
                    className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                        userRole === r 
                        ? "bg-white text-accent shadow-sm" 
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <Badge variant="outline" className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-emerald-50/50 text-emerald-600 border-emerald-100 font-black text-[10px] tracking-widest shadow-sm shadow-emerald-100">
                <Activity className="h-3 w-3 animate-pulse" />
                UPLINK ACTIVE
              </Badge>
              <button className="relative h-10 w-10 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-50 transition-all group">
                <Bell className="h-5 w-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500 border-2 border-white animate-bounce" />
              </button>
            </div>
          </div>
        </header>

        {/* Core Screen */}
        <main className="flex-1 p-8 md:p-12 overflow-auto bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px]">
          <div className="max-w-7xl mx-auto">
            {children || <Outlet />}
          </div>
        </main>
      </div>
    </div>
  );
}
