import { useState, useEffect } from "react";
import { Download, FileText, BarChart3, TrendingUp, Search, Calendar, Filter, FileBarChart, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function Reports() {
  const [reportType, setReportType] = useState("sales"); // sales, inventory, profit
  const [filters, setFilters] = useState({
    product: "",
    rep: "",
    dateStart: "",
    dateEnd: ""
  });

  const [mockData, setMockData] = useState<any[]>([]);

  useEffect(() => {
    // Generate mock data based on report type
    if (reportType === 'sales') {
        setMockData([
            { id: 1, date: "2026-03-20", product: "Cable 2m", rep: "Sarah K.", value: 1200, status: "Completed" },
            { id: 2, date: "2026-03-18", product: "Widget Pro", rep: "James L.", value: 4500, status: "Completed" },
            { id: 3, date: "2026-03-15", product: "Sensor V3", rep: "Sarah K.", value: 850, status: "Pending" },
            { id: 4, date: "2026-03-10", product: "Consulting", rep: "Maria R.", value: 12500, status: "Completed" },
        ]);
    } else {
        setMockData([
            { id: 1, sku: "WID-PRO-01", name: "Widget Pro", stock: 145, value: 45000, status: "Optimal" },
            { id: 2, sku: "CAB-2M-09", name: "Cable 2m", stock: 12, value: 3400, status: "Low Stock" },
            { id: 3, sku: "SEN-V3-X8", name: "Sensor V3", stock: 5, value: 1250, status: "Critical" },
        ]);
    }
  }, [reportType]);

  const exportCSV = () => {
    toast.info("Preparing High-Fidelity CSV Data Stream...");
    setTimeout(() => {
        const headers = reportType === 'sales' ? ["Date", "Product", "Rep", "Value", "Status"] : ["SKU", "Name", "Stock", "Value", "Status"];
        let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + 
            mockData.map(d => Object.values(d).slice(1).join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${reportType}_report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        toast.success("CSV Export Sequence Successful");
    }, 1200);
  };

  const exportPDF = () => {
    toast.info("Synthesizing PDF Ledger... Opening Print Sub-routine.");
    setTimeout(() => {
        window.print();
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20 no-print">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-100 px-3 py-1 text-xs font-black tracking-widest uppercase">
              Financial Intelligence
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Advanced Analytics
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <FileBarChart className="h-5 w-5 text-accent" />
            Cross-module intelligence harvesting and reporting
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={exportCSV} className="h-11 px-6 bg-slate-900 text-white hover:bg-slate-800 font-bold rounded-xl shadow-lg">
            <Download className="h-4 w-4 mr-2" />
            Download CSV
          </Button>
          <Button onClick={exportPDF} className="h-11 px-6 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 font-bold rounded-xl">
             <FileText className="h-4 w-4 mr-2" />
             Generate PDF
          </Button>
        </div>
      </div>

      <div className="flex gap-4 p-1 bg-slate-100/50 rounded-2xl w-fit">
        {[
          { id: "sales", label: "SALES PERFORMANCE", icon: TrendingUp },
          { id: "inventory", label: "ASSET VALUATION", icon: BarChart3 },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setReportType(t.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                reportType === t.id ? "bg-white text-accent shadow-sm translate-z-10" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
         <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Filter by Product</label>
            <Input 
                placeholder="Product ID or Name..." 
                className="h-10 rounded-xl bg-slate-50 border-none outline-none focus:ring-1 focus:ring-accent" 
                value={filters.product}
                onChange={e => setFilters({...filters, product: e.target.value})}
            />
         </div>
         <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Filter by Rep</label>
            <Input 
                placeholder="Agent Identity..." 
                className="h-10 rounded-xl bg-slate-50 border-none outline-none focus:ring-1 focus:ring-accent" 
                value={filters.rep}
                onChange={e => setFilters({...filters, rep: e.target.value})}
            />
         </div>
         <div className="space-y-2 col-span-2 flex gap-4">
            <div className="flex-1 space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Date Horizon Start</label>
                <Input type="date" className="h-10 rounded-xl bg-slate-50 border-none" />
            </div>
            <div className="flex-1 space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Date Horizon End</label>
                <Input type="date" className="h-10 rounded-xl bg-slate-50 border-none" />
            </div>
         </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden min-h-[400px]">
        <table className="w-full">
            <thead>
                <tr className="text-left bg-slate-50/50">
                    {reportType === 'sales' ? (
                        <>
                            <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Closing Date</th>
                            <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Asset Product</th>
                            <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Agent ID</th>
                            <th className="p-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Volume ($)</th>
                            <th className="p-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Sync Status</th>
                        </>
                    ) : (
                        <>
                            <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">SKU Serial</th>
                            <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Name</th>
                            <th className="p-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Unit Count</th>
                            <th className="p-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Valuation ($)</th>
                            <th className="p-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Lifecycle</th>
                        </>
                    )}
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
               {mockData.map(d => (
                   <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                        {reportType === 'sales' ? (
                            <>
                                <td className="p-5 text-slate-400 font-mono text-xs">{d.date}</td>
                                <td className="p-5 font-bold text-slate-900 italic">{d.product}</td>
                                <td className="p-5 text-slate-500 font-bold">{d.rep}</td>
                                <td className="p-5 text-right font-black text-slate-900">${d.value.toLocaleString()}</td>
                                <td className="p-5 text-center">
                                    <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 border-none font-black text-[9px]">{d.status}</Badge>
                                </td>
                            </>
                        ) : (
                            <>
                                <td className="p-5 text-slate-400 font-mono text-xs uppercase tracking-tighter">{d.sku}</td>
                                <td className="p-5 font-bold text-slate-900 italic">{d.name}</td>
                                <td className="p-5 text-center">
                                    <span className="text-xl font-black text-slate-900">{d.stock}</span>
                                </td>
                                <td className="p-5 text-right font-black text-slate-900">${d.value.toLocaleString()}</td>
                                <td className="p-5 text-center">
                                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                        d.status === 'Optimal' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                                    }`}>
                                        <div className={`h-1.5 w-1.5 rounded-full ${d.status === 'Optimal' ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'}`} />
                                        {d.status}
                                    </div>
                                </td>
                            </>
                        )}
                   </tr>
               ))}
            </tbody>
        </table>
        {mockData.length === 0 && (
            <div className="p-32 text-center text-slate-300">
               <Crosshair className="h-12 w-12 mx-auto mb-4 opacity-20" />
               <p className="font-black uppercase tracking-widest text-[10px]">Zero Intel Found on Current Date Vista</p>
            </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
            .no-print { display: none !important; }
            .print-only { display: block !important; }
            body { background: white !important; }
            table { width: 100% !important; border-collapse: collapse; }
            th, td { border: 1px solid #e5e7eb; padding: 12px; }
            th { background-color: #f9fafb !important; color: black !important; }
        }
      ` }} />
    </div>
  );
}
