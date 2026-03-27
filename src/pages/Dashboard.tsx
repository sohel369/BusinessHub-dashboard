import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp,
  DollarSign,
  Package,
  FileText,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  ChevronRight,
  AlertCircle,
  Plus,
  Shield
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { Badge } from "@/components/ui/badge";

const iconMap: Record<string, any> = {
  TrendingUp,
  DollarSign,
  Package,
  FileText,
  Users,
};

const CHART_COLORS = ["#0ea5e9", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"];

// Built-in business data — no backend required
const MOCK_DATA = {
  metrics: [
    { label: "Revenue", value: "$124,500", change: "+12.5%", up: true, icon: "DollarSign" },
    { label: "Orders", value: "1,245", change: "+8.2%", up: true, icon: "TrendingUp" },
    { label: "Inventory", value: "3,420", change: "-2.1%", up: false, icon: "Package" },
    { label: "Invoices", value: "342", change: "+15.3%", up: true, icon: "FileText" },
  ],
  revenueData: [
    { month: "Jan", revenue: 65000, target: 60000 },
    { month: "Feb", revenue: 72000, target: 65000 },
    { month: "Mar", revenue: 68000, target: 70000 },
    { month: "Apr", revenue: 85000, target: 75000 },
    { month: "May", revenue: 92000, target: 80000 },
    { month: "Jun", revenue: 98000, target: 85000 },
    { month: "Jul", revenue: 105000, target: 90000 },
    { month: "Aug", revenue: 112000, target: 95000 },
    { month: "Sep", revenue: 108000, target: 100000 },
    { month: "Oct", revenue: 118000, target: 105000 },
    { month: "Nov", revenue: 124500, target: 110000 },
    { month: "Dec", revenue: 135000, target: 120000 },
  ],
  pipelineData: [
    { stage: "Lead", count: 45 },
    { stage: "Qualified", count: 32 },
    { stage: "Proposal", count: 18 },
    { stage: "Negotiation", count: 12 },
    { stage: "Closed", count: 8 },
  ],
  recentDeals: [
    { name: "Acme Corp", rep: "Sarah Johnson", value: "$45,000", stage: "Closed" },
    { name: "TechVault Inc", rep: "Michael Chen", value: "$32,500", stage: "Negotiation" },
    { name: "GlobalTrade Ltd", rep: "Emily Davis", value: "$28,000", stage: "Proposal" },
    { name: "NexGen Solutions", rep: "David Park", value: "$51,200", stage: "Closed" },
    { name: "Pinnacle Group", rep: "Lisa Wang", value: "$19,800", stage: "Qualified" },
  ],
  lowStockItems: [
    { name: "Wireless Keyboard", sku: "SKU-WK-0042", stock: 5, threshold: 20 },
    { name: "USB-C Hub Adapter", sku: "SKU-UH-0118", stock: 3, threshold: 15 },
    { name: "LED Monitor 27\"", sku: "SKU-LM-0273", stock: 8, threshold: 25 },
    { name: "Ergonomic Mouse", sku: "SKU-EM-0091", stock: 2, threshold: 10 },
  ],
};

export default function Dashboard() {
  const [isConnected] = useState(true);
  const navigate = useNavigate();

  const data = MOCK_DATA;

  const { metrics, revenueData, pipelineData, recentDeals, lowStockItems } = data;

  const userRole = localStorage.getItem("user_role") || "sales";
  const userName = localStorage.getItem("user_name") || "User";

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            {userRole === 'admin' ? (
              <Badge variant="outline" className="bg-slate-900 text-white border-slate-700 px-3 py-1 text-[10px] font-black tracking-widest uppercase animate-pulse">
                SYSTEM ARCHITECT: FULL ACCESS
              </Badge>
            ) : (
                <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-100 px-3 py-1 text-[10px] font-black tracking-widest uppercase">
                    Standard View: {userRole.toUpperCase()}
                </Badge>
            )}
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
            Live Operations
            <span className="text-slate-300 font-normal">/</span>
            <span className="text-accent italic">{userName}</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg mt-1 flex items-center gap-2">
            <Zap className="h-4 w-4 text-accent fill-accent" />
            {userRole === 'admin' ? "Managing enterprise-wide synchronized protocols" : "Real-time business intelligence stream"}
          </p>
        </div>
        <div className={`flex items-center gap-3 px-5 py-2 rounded-2xl border transition-all duration-500 ${
          isConnected ? "bg-emerald-50/50 border-emerald-100 text-emerald-600 shadow-emerald-100" : "bg-amber-50/50 border-amber-100 text-amber-600 shadow-amber-100"
        } shadow-lg font-bold text-sm`}>
          <div className={`h-3 w-3 rounded-full ${isConnected ? "bg-emerald-500 animate-ping" : "bg-amber-500"}`} />
          {isConnected ? "SYSTEM ACTIVE" : "RECONNECTING"}
        </div>
      </div>

      {/* Strategic Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button 
          onClick={() => navigate("/invoices")} 
          className="relative overflow-hidden group p-8 bg-blue-600 rounded-[40px] text-white text-left transition-all hover:scale-[1.02] shadow-xl shadow-blue-200"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <ArrowUpRight className="h-6 w-6 opacity-40 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
          <h3 className="text-2xl font-black mb-2 italic">Issue New Invoice</h3>
          <p className="text-blue-100 text-sm font-medium uppercase tracking-widest text-[10px]">BHC-INV protocol active</p>
        </button>

        <button 
          onClick={() => navigate("/reports")} 
          className="relative overflow-hidden group p-8 bg-slate-900 rounded-[40px] text-white text-left transition-all hover:scale-[1.02] shadow-xl shadow-slate-200"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <ArrowUpRight className="h-6 w-6 opacity-40 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
          <h3 className="text-2xl font-black mb-2 italic">Advanced Reports</h3>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest text-[10px]">Export CSV/PDF assets</p>
        </button>

        <button 
          onClick={() => navigate("/users")} 
          className="relative overflow-hidden group p-8 bg-accent rounded-[40px] text-accent-foreground text-left transition-all hover:scale-[1.02] shadow-xl shadow-accent/20"
        >
          <div className="flex justify-between items-start mb-10">
            <div className="h-14 w-14 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center">
              <Shield className="h-8 w-8 text-accent-foreground" />
            </div>
            <ArrowUpRight className="h-6 w-6 opacity-40 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
          <h3 className="text-2xl font-black mb-2 italic">Security Protocol</h3>
          <p className="text-accent-foreground/60 text-sm font-medium uppercase tracking-widest text-[10px]">Permission control layers</p>
        </button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m: any) => {
          const IconComponent = iconMap[m.icon] || DollarSign;
          return (
            <div key={m.label} className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-6 hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <IconComponent className="h-12 w-12 text-accent" />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">{m.label}</span>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-black text-slate-900 dark:text-white">{m.value}</div>
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${m.up ? "text-emerald-500" : "text-rose-500"}`}>
                    <div className={`p-1 rounded-md ${m.up ? "bg-emerald-50" : "bg-rose-50"}`}>
                        {m.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    </div>
                    {m.change} 
                    <span className="text-slate-300 font-normal ml-1">vs target</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-8 lg:col-span-2 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">Revenue Performance</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Growth vs Projections</p>
            </div>
            <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <button className="px-4 py-1.5 rounded-lg text-xs font-bold transition-all bg-white text-slate-900 shadow-sm hover:text-accent">DAILY</button>
                <button className="px-4 py-1.5 rounded-lg text-xs font-bold transition-all bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20">MONTHLY</button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} tickFormatter={(v) => `$${v / 1000}K`} />
                <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 800 }} 
                    formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} 
                />
                <Area type="monotone" dataKey="target" stroke="#e2e8f0" strokeDasharray="8 8" fill="none" strokeWidth={2} />
                <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" fill="url(#revGrad)" strokeWidth={3} animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-8 shadow-sm">
          <div className="space-y-1 mb-8">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Stage Distribution</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Funnel Velocity</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData} layout="vertical" margin={{ left: -20 }}>
                <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 800, fill: '#64748b' }} width={80} />
                <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', fontWeight: 800 }}
                    formatter={(v: number) => [v, "Deals"]} 
                />
                <Bar dataKey="count" radius={[0, 10, 10, 0]} barSize={20}>
                  {pipelineData.map((_entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 p-8 shadow-sm overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 dark:text-white italic">High Velocity Deals</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active opportunities</p>
            </div>
            <button className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-slate-50">
                  <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Enterprise</th>
                  <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Executive</th>
                  <th className="pb-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Contract</th>
                  <th className="pb-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentDeals.map((deal: any) => (
                  <tr key={deal.name} className="group/row hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 font-bold text-slate-900 dark:text-white">{deal.name}</td>
                    <td className="py-4">
                        <div className="flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-slate-200 flex items-center justify-center text-[8px] font-black">
                                {deal.rep.split(' ')[0][0]}{deal.rep.split(' ').pop()[0]}
                            </div>
                            <span className="text-sm font-medium text-slate-600">{deal.rep}</span>
                        </div>
                    </td>
                    <td className="py-4 text-right">
                        <span className="text-sm font-black text-slate-900">{deal.value}</span>
                    </td>
                    <td className="py-4 text-right">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          deal.stage === "Closed"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {deal.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-rose-50/30 dark:bg-rose-950/20 rounded-3xl border border-rose-100 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
                <h3 className="text-xl font-black text-rose-900 dark:text-rose-100">Critical Replenishment</h3>
                <p className="text-xs font-bold text-rose-400 uppercase tracking-widest">Inventory Health Alerts</p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-black animate-bounce shadow-lg shadow-rose-200">
                {lowStockItems.length}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {lowStockItems.map((item: any) => (
              <div key={item.sku} className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-rose-100/50 flex flex-col gap-3 group hover:scale-[1.02] transition-transform">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="font-extrabold text-slate-900 leading-tight">{item.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 font-mono tracking-tighter">{item.sku}</p>
                    </div>
                    <AlertCircle className="h-4 w-4 text-rose-500" />
                </div>
                
                <div className="flex items-end justify-between mt-2">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">On Hand</p>
                        <p className="text-2xl font-black text-rose-600 leading-none">{item.stock}</p>
                    </div>
                    <div className="text-right">
                        <Badge variant="outline" className="border-rose-200 text-rose-600 bg-rose-50 text-[10px] py-0">MIN: {item.threshold}</Badge>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
