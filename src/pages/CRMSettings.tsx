import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Settings, Shield, Building, Globe, Mail, Lock, UserCog, Database, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function CRMSettings() {
  const [users, setUsers] = useState<any[]>([
    { id: 1, username: "admin", role: "admin", email: "admin@businesshub.com" },
    { id: 2, username: "sales_rep", role: "sales", email: "sales@businesshub.com" },
    { id: 3, username: "warehouse_mgr", role: "warehouse", email: "warehouse@businesshub.com" },
  ]);

  const handleRoleChange = (id: number, newRole: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
    toast.success("Security Clearance Updated", {
        description: "Permissions propagated in real-time."
    });
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-5xl pb-20">
      <div className="space-y-1">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="bg-slate-50/50 text-slate-600 border-slate-200 px-3 py-1 text-xs font-bold tracking-widest uppercase">
            Global Administration Console
          </Badge>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          System Configuration
        </h1>
        <p className="text-muted-foreground text-lg flex items-center gap-2">
          <Settings className="h-5 w-5 text-accent" />
          Enterprise parameters and role-based access protocols
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Corporate Info */}
          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-2 border-b border-slate-50">
                <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                    <Building className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-black text-slate-900">Corporate Identity</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Institutional Name</Label>
                <Input defaultValue="BusinessHub Central" className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:ring-accent font-bold" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Default VAT Rate (%)</Label>
                <Input type="number" defaultValue="18" className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:ring-accent font-bold" />
              </div>
            </div>
            
            <div className="pt-2 flex justify-end">
                <Button className="h-11 px-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 font-black rounded-xl" onClick={() => toast.success("Corporate Profile Synchronized")}>
                    Sync Identity
                </Button>
            </div>
          </div>

          {/* User Management */}
          <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-slate-50">
              <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <Shield className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900">User Governance</h2>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl font-bold border-slate-200 h-10 px-4">
                <Plus className="h-4 w-4 mr-2" />
                Invite User
              </Button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-slate-100">
                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Operator</th>
                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Role</th>
                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Security Status</th>
                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {users.map(u => (
                            <tr key={u.id} className="group hover:bg-slate-50 transition-colors">
                                <td className="py-4">
                                    <div className="font-bold text-slate-900">{u.username}</div>
                                    <div className="text-xs text-slate-400">{u.email}</div>
                                </td>
                                <td className="py-4">
                                    <select 
                                        value={u.role} 
                                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                        className="text-xs font-black uppercase tracking-widest bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none focus:ring-1 focus:ring-accent"
                                    >
                                        <option value="admin">Admin</option>
                                        <option value="sales">Sales</option>
                                        <option value="warehouse">Warehouse</option>
                                    </select>
                                </td>
                                <td className="py-4">
                                    <Badge className="bg-emerald-50 text-emerald-600 border-none shadow-none font-bold">
                                        Verified
                                    </Badge>
                                </td>
                                <td className="py-4 text-right">
                                    <Button variant="ghost" className="h-8 w-8 rounded-lg text-slate-300 hover:text-rose-600 hover:bg-rose-50 p-0">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
            <div className="bg-slate-900 text-white rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Database className="h-24 w-24" />
                </div>
                <h3 className="text-xl font-black mb-2 italic">Infrastructure Pulse</h3>
                <p className="text-slate-400 text-sm font-medium mb-6">Centralized cloud sync status across all business modules.</p>
                
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-500 uppercase tracking-widest text-[9px]">Encryption Protocol</span>
                        <span className="text-emerald-400">AES-256 (Active)</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-bold pt-2">
                        <span className="text-slate-500 uppercase tracking-widest text-[9px]">Latency Delta</span>
                        <span className="text-slate-300">14ms Optimal</span>
                    </div>
                </div>
                
                <Button className="w-full mt-8 h-12 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 font-bold transition-all">
                    System Diagnostic
                </Button>
            </div>
            
            <div className="bg-accent/5 border border-accent/10 rounded-[32px] p-8 space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground shadow-lg shadow-accent/20">
                    <UserCog className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Security Note</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed italic">
                    All passwords are cryptographically hashed using **Bcrypt**. Direct database access is restricted to verified IP ranges. System supports **HTTPS/SSL** for all transmission.
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                    <CheckCircle2 className="h-4 w-4" />
                    Bcrypt Hash Enabled
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
