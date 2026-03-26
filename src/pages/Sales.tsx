import { useState, useEffect } from "react";
import { Plus, Search, Filter, MoreHorizontal, TrendingUp, Users, DollarSign, Calendar, ArrowRight, Kanban, Download, FileBarChart, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const stages = ["Lead", "Qualified", "Proposal", "Negotiation", "Closed Won"];

const stageStyles: Record<string, { border: string; bg: string; text: string; dot: string }> = {
  Lead: { border: "border-slate-200", bg: "bg-slate-50", text: "text-slate-600", dot: "bg-slate-400" },
  Qualified: { border: "border-blue-200", bg: "bg-blue-50/50", text: "text-blue-600", dot: "bg-blue-500" },
  Proposal: { border: "border-purple-200", bg: "bg-purple-50/50", text: "text-purple-600", dot: "bg-purple-500" },
  Negotiation: { border: "border-amber-200", bg: "bg-amber-50/50", text: "text-amber-600", dot: "bg-amber-500" },
  "Closed Won": { border: "border-emerald-200", bg: "bg-emerald-50/50", text: "text-emerald-600", dot: "bg-emerald-500" },
};

export default function Sales() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState("pipeline");
  const [deals, setDeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States for Reports
  const [reportFilters, setReportFilters] = useState({
    product: "",
    rep: "",
    startDate: "",
    endDate: ""
  });

  const userRole = localStorage.getItem("user_role") || "admin";
  const userName = localStorage.getItem("user_name") || "";

  const fetchSalesData = async () => {
    try {
      setLoading(true);
      // In a real app, we'd fetch from /api/sales. 
      // For now, we'll use the dashboard data or mock it if unavailable.
      const response = await fetch("http://localhost:8000/api/dashboard");
      const data = await response.json();
      // Transforming dashboard data to match our pipeline structure
      // Mocking some data if the backend endpoint is strictly metrics
      setDeals([
        { id: "1", company: "MegaCorp Industries", value: 67000, rep: "Sarah K.", probability: 15, date: "2026-03-20", stage: "Lead", product: "Widget Pro" },
        { id: "2", company: "BlueWave Systems", value: 23000, rep: "James L.", probability: 20, date: "2026-03-18", stage: "Lead", product: "Cable 2m" },
        { id: "3", company: "GlobalTrade Inc", value: 45000, rep: "Maria R.", probability: 40, date: "2026-03-15", stage: "Qualified", product: "Sensor V3" },
        { id: "5", company: "Acme Corp", value: 24500, rep: "Sarah K.", probability: 75, date: "2026-03-10", stage: "Proposal", product: "Consulting" },
        { id: "7", company: "TechVentures", value: 18200, rep: "Maria R.", probability: 85, date: "2026-03-05", stage: "Negotiation", product: "License Key" },
        { id: "8", company: "StartupXYZ", value: 12800, rep: "David M.", probability: 100, date: "2026-03-01", stage: "Closed Won", product: "Widget Pro" },
      ]);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesData();
  }, []);

  const exportCSV = () => {
    const headers = ["Company", "Value", "Representative", "Stage", "Probability", "Date", "Product"];
    const rows = filteredDeals.map(d => [
      d.company,
      d.value,
      d.rep,
      d.stage,
      d.probability,
      d.date,
      d.product
    ]);

    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sales_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.success("CSV Report Exported Successfully");
  };

  const filteredDeals = deals.filter(d => {
    const matchSearch = !search || d.company.toLowerCase().includes(search.toLowerCase()) || d.rep.toLowerCase().includes(search.toLowerCase());
    const matchRep = !reportFilters.rep || d.rep.toLowerCase().includes(reportFilters.rep.toLowerCase());
    const matchProduct = !reportFilters.product || d.product.toLowerCase().includes(reportFilters.product.toLowerCase());
    const matchRole = userRole === 'admin' || d.rep.toLowerCase() === userName.toLowerCase();
    return matchSearch && matchRep && matchProduct && matchRole;
  });

  const totalValue = filteredDeals.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-accent/5 text-accent border-accent/20 px-3 py-1 text-xs font-bold tracking-widest uppercase">
              Revenue Control {userRole !== 'admin' && '(Limited View)'}
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {view === 'pipeline' ? 'Sales Pipeline' : 'Sales Analytics'}
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            <span className="font-semibold text-slate-700 dark:text-slate-300">{filteredDeals.length} opportunities</span> 
            <span className="text-slate-300">|</span>
            <span className="font-bold text-accent">${totalValue.toLocaleString()} volume</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Tabs value={view} onValueChange={setView} className="bg-slate-100 p-1 rounded-xl">
            <TabsList className="bg-transparent border-none">
              <TabsTrigger value="pipeline" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-accent font-bold">
                <Kanban className="h-4 w-4 mr-2" />
                Pipeline
              </TabsTrigger>
              <TabsTrigger value="reports" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-accent font-bold">
                <FileBarChart className="h-4 w-4 mr-2" />
                Reports
              </TabsTrigger>
            </TabsList>
          </Tabs>
          {view === 'reports' && (
            <Button onClick={exportCSV} className="h-11 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl shadow-lg shadow-emerald-100">
              <Download className="h-4 w-4 mr-2" />
              Download CSV
            </Button>
          )}
          {view === 'pipeline' && (
            <Button className="h-11 px-6 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 font-bold rounded-xl">
                <Plus className="h-5 w-5 mr-2" />
                New Deal
            </Button>
          )}
        </div>
      </div>

      {view === 'pipeline' ? (
        <>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search by company or representative..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 pl-12 bg-white dark:bg-slate-900 border-slate-200 focus:ring-accent transition-all duration-300 shadow-sm rounded-xl"
              />
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide">
            {stages.map((stage) => {
              const style = stageStyles[stage];
              const stageDeals = filteredDeals.filter(d => d.stage === stage);
              const stageValue = stageDeals.reduce((s, d) => s + d.value, 0);

              return (
                <div key={stage} className="flex-shrink-0 w-80 group snap-center">
                  <div className={`rounded-2xl border ${style.border} ${style.bg} p-4 mb-4 backdrop-blur-sm transition-all duration-300 group-hover:shadow-md`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${style.dot} animate-pulse`} />
                        <h3 className={`font-bold text-sm tracking-wide uppercase ${style.text}`}>{stage}</h3>
                      </div>
                      <Badge variant="secondary" className="bg-white dark:bg-slate-800 font-bold border-slate-100">
                        {stageDeals.length}
                      </Badge>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-slate-800 dark:text-white">${(stageValue/1000).toFixed(1)}k</span>
                      <span className="text-xs font-medium text-slate-500 tracking-tight">VOLUME</span>
                    </div>
                  </div>

                  <div className="space-y-4 min-h-[500px] p-1 rounded-2xl bg-slate-50/30 dark:bg-slate-900/10 border border-dashed border-slate-200">
                    {stageDeals.map((deal) => (
                      <div
                        key={deal.id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 p-5 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
                      >
                        <div className="flex flex-col gap-4">
                            <div className="space-y-1">
                                <h4 className="font-bold text-slate-900 dark:text-white leading-tight group-hover:text-accent transition-colors">{deal.company}</h4>
                                <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{deal.product}</div>
                            </div>
                            <div className="text-2xl font-black text-slate-900 dark:text-white">${deal.value.toLocaleString()}</div>
                            <div className="flex items-center justify-between text-xs font-bold">
                                <div className="text-slate-600 dark:text-slate-400 italic">By {deal.rep}</div>
                                <span className="text-accent">{deal.probability}% Prob</span>
                            </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-slate-400">Filter by Product</Label>
              <Input 
                placeholder="Product Name..." 
                value={reportFilters.product} 
                onChange={e => setReportFilters({...reportFilters, product: e.target.value})}
                className="h-10 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-slate-400">Filter by Representative</Label>
              <Input 
                placeholder="Rep Name..." 
                value={reportFilters.rep} 
                onChange={e => setReportFilters({...reportFilters, rep: e.target.value})}
                className="h-10 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-slate-400">Date Range Start</Label>
              <Input type="date" className="h-10 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-slate-400">Date Range End</Label>
              <Input type="date" className="h-10 rounded-xl" />
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
             <table className="w-full">
                <thead>
                  <tr className="text-left bg-slate-50/50">
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Company</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Representative</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Value</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Stage</th>
                    <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Closing Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredDeals.map(d => (
                    <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-5 font-bold text-slate-900">{d.company}</td>
                      <td className="p-5 text-slate-600 font-medium italic">{d.rep}</td>
                      <td className="p-5 text-slate-500 font-bold">{d.product}</td>
                      <td className="p-5 text-right font-black text-slate-900">${d.value.toLocaleString()}</td>
                      <td className="p-5 text-center">
                        <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold">{d.stage}</Badge>
                      </td>
                      <td className="p-5 text-slate-400 font-mono text-xs">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
             {filteredDeals.length === 0 && (
               <div className="p-20 text-center text-slate-300">
                  <Crosshair className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p className="font-black uppercase tracking-widest">No Intelligence Matching Criteria</p>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
}
