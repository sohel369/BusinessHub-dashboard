import { useState } from "react";
import { Search, Plus, Mail, Phone, ExternalLink, MessageSquare, UserPlus, Star, Building2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const customers = [
  { id: 1, name: "Acme Corp", contact: "John Smith", email: "john@acme.com", phone: "+1 555-0101", deals: 3, totalSpent: 72500, lastActivity: "2 min ago", status: "enterprise" },
  { id: 2, name: "TechVentures", contact: "Lisa Chen", email: "lisa@techventures.com", phone: "+1 555-0102", deals: 2, totalSpent: 36400, lastActivity: "1 hour ago", status: "growth" },
  { id: 3, name: "GlobalTrade Inc", contact: "Ahmed Hassan", email: "ahmed@globaltrade.com", phone: "+1 555-0103", deals: 5, totalSpent: 145000, lastActivity: "Yesterday", status: "enterprise" },
  { id: 4, name: "StartupXYZ", contact: "Emma Davis", email: "emma@startupxyz.com", phone: "+1 555-0104", deals: 1, totalSpent: 12800, lastActivity: "3 days ago", status: "startup" },
  { id: 5, name: "NovaTech", contact: "Carlos Rivera", email: "carlos@novatech.com", phone: "+1 555-0105", deals: 4, totalSpent: 98000, lastActivity: "Today", status: "enterprise" },
  { id: 6, name: "PrimeLogistics", contact: "Sara Johnson", email: "sara@primelogistics.com", phone: "+1 555-0106", deals: 2, totalSpent: 76000, lastActivity: "4 days ago", status: "growth" },
];

export default function Customers() {
  const [search, setSearch] = useState("");

  const filtered = customers.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.contact.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-indigo-50/50 text-indigo-600 border-indigo-200 px-3 py-1 text-xs font-bold tracking-widest uppercase">
              Global Accounts
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Client Database
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-accent" />
            Managing {customers.length} high-value enterprise entities
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 border-slate-200 hover:bg-accent/5 hover:text-accent hover:border-accent/20 shadow-sm px-6 font-bold transition-all">
            <Globe className="h-4 w-4 mr-2" />
            Segment Analysis
          </Button>
          <Button className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 transition-all font-black">
            <UserPlus className="h-5 w-5 mr-2" />
            Onboard New Client
          </Button>
        </div>
      </div>

      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <Input 
            placeholder="Search by Entity Name or Primary Executive..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            className="h-14 pl-12 bg-white border-slate-200 focus:ring-accent shadow-sm rounded-2xl font-medium" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => (
          <div key={c.id} className="group bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 p-8 shadow-sm hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <Building2 className="h-32 w-32" />
            </div>
            
            <div className="flex items-start justify-between mb-6">
              <div className="h-14 w-14 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 flex items-center justify-center text-accent text-xl font-black shadow-inner">
                {c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <Badge variant="outline" className={`rounded-xl px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest ${
                  c.status === 'enterprise' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                  c.status === 'growth' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-50 text-slate-500'
              }`}>
                  {c.status}
              </Badge>
            </div>

            <div className="space-y-1 pb-6">
                <h3 className="text-xl font-black text-slate-900 group-hover:text-accent transition-colors truncate">{c.name}</h3>
                <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-400 italic">Managed by {c.contact}</span>
                </div>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-sm font-medium text-slate-500 group-hover:text-slate-900 transition-colors">
                  <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="truncate">{c.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-medium text-slate-500 group-hover:text-slate-900 transition-colors">
                  <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span>{c.phone}</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl">
              <div className="space-y-0.5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lifetime Value</p>
                <p className="text-lg font-black text-slate-900">${c.totalSpent.toLocaleString()}</p>
              </div>
              <div className="text-right space-y-0.5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deals</p>
                <div className="flex items-center justify-end gap-1.5">
                    <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                    <span className="text-lg font-black text-slate-900">{c.deals}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400">Activity: {c.lastActivity}</span>
                <button className="h-8 w-8 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-accent transition-all group/btn shadow-lg shadow-slate-200">
                    <ExternalLink className="h-4 w-4 group-hover/btn:scale-110" />
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
