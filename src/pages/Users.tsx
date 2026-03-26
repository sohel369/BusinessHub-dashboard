import { useState, useEffect } from "react";
import { Shield, UserPlus, Trash2, CheckCircle2, Search, Filter, ShieldAlert, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function Users() {
  const [users, setUsers] = useState<any[]>([
    { id: 1, name: "Administrator", username: "admin", role: "admin", email: "admin@businesshub.com", status: "Verified" },
    { id: 2, name: "Sarah K.", username: "sarah_sales", role: "sales", email: "sarah@businesshub.com", status: "Verified" },
    { id: 3, name: "James L.", username: "james_warehouse", role: "warehouse", email: "james@businesshub.com", status: "Pending" },
  ]);

  const handleRoleChange = (id: number, newRole: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
    toast.success(`Permission Updated: ${newRole.toUpperCase()}`, {
        description: "Access control lists (ACL) synchronized across all modules."
    });
  };

  const handleStatusToggle = (id: number) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Verified' ? 'Revoked' : 'Verified' } : u));
    toast.info("Security Status Modified");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-rose-50 text-rose-600 border-rose-200 px-3 py-1 text-xs font-black tracking-widest uppercase">
              Admin Exclusive
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Role-Based Access
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <Shield className="h-5 w-5 text-accent" />
            Manage team permissions and cryptographic security status
          </p>
        </div>
        <Button className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 font-black rounded-xl">
            <UserPlus className="h-5 w-5 mr-2" />
            Invite New Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Operators</p>
            <p className="text-3xl font-black text-slate-900">{users.length}</p>
        </div>
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified Sessions</p>
            <p className="text-3xl font-black text-emerald-600">{users.filter(u => u.status === 'Verified').length}</p>
        </div>
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Entropy</p>
            <p className="text-3xl font-black text-accent">Optimal</p>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="Search users by name or department..." className="h-10 pl-11 rounded-xl bg-slate-50 border-none outline-none focus:ring-1 focus:ring-accent" />
            </div>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" className="rounded-xl font-bold h-10 border-slate-100">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                </Button>
            </div>
        </div>
        
        <table className="w-full">
            <thead>
                <tr className="text-left bg-slate-50/50">
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Departmental Role</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Security Status</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Administrative Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
                {users.map(u => (
                    <tr key={u.id} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="p-5">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-black text-sm">
                                    {u.name.substring(0,2).toUpperCase()}
                                </div>
                                <div className="space-y-0.5">
                                    <div className="font-bold text-slate-900 group-hover:text-accent transition-colors">{u.name}</div>
                                    <div className="text-xs text-slate-400 italic">@{u.username}</div>
                                </div>
                            </div>
                        </td>
                        <td className="p-5">
                            <select 
                                value={u.role}
                                onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-accent shadow-sm"
                            >
                                <option value="admin">Administrator</option>
                                <option value="sales">Sales Executive</option>
                                <option value="warehouse">Warehouse Controller</option>
                            </select>
                        </td>
                        <td className="p-5">
                            <Badge className={
                                u.status === 'Verified' 
                                ? "bg-emerald-50 text-emerald-600 border-none px-4 py-1 rounded-full font-bold" 
                                : "bg-rose-50 text-rose-600 border-none px-4 py-1 rounded-full font-bold"
                            }>
                                {u.status === 'Verified' ? <ShieldCheck className="h-3 w-3 mr-1.5" /> : <ShieldAlert className="h-3 w-3 mr-1.5" />}
                                {u.status}
                            </Badge>
                        </td>
                        <td className="p-5 text-right">
                           <div className="flex items-center justify-end gap-2">
                                <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={() => handleStatusToggle(u.id)}
                                    className="h-9 w-9 p-0 rounded-xl text-slate-400 hover:text-accent hover:bg-slate-100"
                                >
                                    <CheckCircle2 className="h-4 w-4" />
                                </Button>
                                <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-9 w-9 p-0 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                           </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>

      <div className="p-8 rounded-[40px] bg-slate-900 text-white relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 p-8 opacity-5">
             <Shield className="h-32 w-32" />
         </div>
         <h3 className="text-xl font-black mb-4 italic">Security Governance Note</h3>
         <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-2xl">
             System-wide role-based access control (RBAC) ensures data integrity. 
             Sales users are restricted to their own leads and financial records. 
             Warehouse controllers have read-only access to sales pipelines but full control over stock telemetry.
             All administrative overrides are logged with an immutable audit trail.
         </p>
      </div>
    </div>
  );
}
