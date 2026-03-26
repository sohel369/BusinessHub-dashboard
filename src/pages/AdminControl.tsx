import { useState, useEffect } from "react";
import { 
  Shield, 
  Terminal, 
  Activity, 
  Database, 
  Users, 
  Lock, 
  Zap, 
  RefreshCcw, 
  FileSearch, 
  Download, 
  ShieldCheck, 
  ShieldAlert,
  Settings,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminControl() {
  const [dbStatus, setDbStatus] = useState("Optimal");
  const [apiLatency, setApiLatency] = useState("24ms");
  const [isSyncing, setIsSyncing] = useState(false);
  const [taxRate, setTaxRate] = useState("18");

  const [users, setUsers] = useState<any[]>([
    { id: 1, name: "Principal Administrator", role: "admin", status: "Active", lastLogin: "10 mins ago" },
    { id: 2, name: "Sales Executive A", role: "sales", status: "Active", lastLogin: "2 hours ago" },
    { id: 3, name: "Warehouse Manager", role: "warehouse", status: "Offline", lastLogin: "Yesterday" },
  ]);

  const handleManualSync = () => {
    setIsSyncing(true);
    toast.promise(new Promise(resolve => setTimeout(resolve, 2000)), {
      loading: "Synchronizing global state with Firebase...",
      success: "Protocol sequence completed successfully.",
      error: "Sync failed - Cloud uplink interrupted."
    });
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      {/* System Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-slate-900 text-white border-slate-700 px-3 py-1 text-[10px] font-black tracking-widest uppercase">
              System Architect Console
            </Badge>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white italic">
            Command & Control
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2 font-medium">
            <Terminal className="h-5 w-5 text-accent" />
            Managing enterprise-wide synchronized protocols and ACLs
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleManualSync} disabled={isSyncing} className="h-12 px-8 bg-slate-900 text-white hover:bg-slate-800 shadow-xl font-black rounded-2xl transition-all">
            <RefreshCcw className={`h-5 w-5 mr-3 ${isSyncing ? 'animate-spin' : ''}`} />
            FORCE SYSTEM SYNC
          </Button>
        </div>
      </div>

      {/* Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: "Database Health", val: dbStatus, icon: Database, color: "text-emerald-500", bg: "bg-emerald-50" },
           { label: "API Latency", val: apiLatency, icon: Zap, color: "text-blue-500", bg: "bg-blue-50" },
           { label: "Active Nodes", val: "12", icon: Globe, color: "text-accent", bg: "bg-accent/10" },
           { label: "Security Level", val: "DEFCON 5", icon: Shield, color: "text-slate-900", bg: "bg-slate-100" }
         ].map((t) => (
           <Card key={t.label} className="border-none shadow-sm rounded-[32px] overflow-hidden group">
             <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.label}</p>
                  <p className={`text-2xl font-black ${t.color}`}>{t.val}</p>
                </div>
                <div className={`h-12 w-12 rounded-2xl ${t.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <t.icon className={`h-6 w-6 ${t.color}`} />
                </div>
             </CardContent>
           </Card>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Governance */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[40px] border border-slate-100 overflow-hidden shadow-sm">
             <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 italic">
                  <Users className="h-6 w-6 text-accent" />
                  Operator Governance
                </h3>
                <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase tracking-widest text-slate-400">View All Records</Button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left bg-slate-50/50">
                      <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Operator</th>
                      <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Authority</th>
                      <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Pulse</th>
                      <th className="p-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-slate-50/30 transition-colors">
                        <td className="p-6 font-bold text-slate-900">{u.name}</td>
                        <td className="p-6">
                          <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-black text-[10px] uppercase tracking-widest">
                            {u.role}
                          </Badge>
                        </td>
                        <td className="p-6">
                           <div className="flex items-center gap-2">
                              <div className={`h-2 w-2 rounded-full ${u.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                              <span className="text-xs font-bold text-slate-500">{u.status}</span>
                           </div>
                        </td>
                        <td className="p-6 text-right">
                           <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg hover:text-rose-500">
                              <Lock className="h-4 w-4" />
                           </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>

          <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-5">
                <FileSearch className="h-32 w-32" />
             </div>
             <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-2">
                   <h4 className="text-2xl font-black italic">System Audit Trail</h4>
                   <p className="text-slate-400 text-sm font-medium">Export immutable logs for compliance and accountability checks.</p>
                </div>
                <Button className="bg-white text-slate-900 hover:bg-white/90 font-black px-8 h-12 rounded-2xl shadow-xl shadow-white/5">
                   <Download className="h-4 w-4 mr-3" />
                   EXPORT AUDIT.LOG
                </Button>
             </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="space-y-8">
           <Card className="rounded-[40px] border-none shadow-sm p-8 bg-white space-y-8">
              <div className="space-y-2 border-b border-slate-50 pb-6">
                 <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 italic">
                    <Settings className="h-6 w-6 text-accent" />
                    Global Logic
                 </h3>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Configure immutable system params</p>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Institutional Tax Engine (%)</label>
                    <div className="flex gap-2">
                       <Input value={taxRate} onChange={(e) => setTaxRate(e.target.value)} className="h-12 rounded-2xl font-black bg-slate-50 border-none italic text-lg" />
                       <Button onClick={() => toast.success("Universal Tax Rate Updated")} className="h-12 w-12 rounded-2xl bg-accent text-accent-foreground p-0">
                          <Activity className="h-5 w-5" />
                       </Button>
                    </div>
                 </div>

                 <div className="space-y-4 pt-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">WebSocket Pipeline</span>
                       <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[10px]">ENCRYPTED</Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Inventory Stabilization</span>
                       <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[10px]">ACTIVE</Badge>
                    </div>
                 </div>

                 <div className="pt-8 text-center text-[10px] font-black text-slate-300 uppercase italic tracking-widest">
                    Kernel v8.2.14-PRO
                 </div>
              </div>
           </Card>

           <div className="p-8 bg-rose-50 border border-rose-100 rounded-[40px] space-y-4">
              <div className="flex items-center gap-3 text-rose-600">
                 <ShieldAlert className="h-6 w-6" />
                 <h4 className="font-extrabold uppercase tracking-widest text-sm">Destructive Actions</h4>
              </div>
              <p className="text-xs text-rose-400 font-medium">Exercise caution. Irreversible sequence.</p>
              <Button variant="outline" className="w-full h-11 border-rose-200 text-rose-600 hover:bg-rose-100 rounded-2xl font-black text-[10px] uppercase tracking-widest">
                 WIPE DEMO LEDGER
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
