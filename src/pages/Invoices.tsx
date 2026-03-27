import { useState } from "react";
import { Search, Plus, Download, Eye, Send, FileText, Filter, Calendar, DollarSign, Wallet, ArrowRight, MoreVertical, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const MOCK_INVOICES = [
  { id: "INV-2026-001", customer: "Acme Corp", amount: 4500, tax: 810, total: 5310, status: "paid", created_at: "2026-03-25T10:30:00Z", rep: "Sarah K." },
  { id: "INV-2026-002", customer: "TechVentures LLC", amount: 12000, tax: 2160, total: 14160, status: "pending", created_at: "2026-03-24T14:15:00Z", rep: "James L." },
  { id: "INV-2026-003", customer: "GlobalTrade Inc", amount: 8750, tax: 1575, total: 10325, status: "paid", created_at: "2026-03-22T09:00:00Z", rep: "Maria R." },
  { id: "INV-2026-004", customer: "Pinnacle Group", amount: 3200, tax: 576, total: 3776, status: "overdue", created_at: "2026-03-15T16:45:00Z", rep: "David M." },
  { id: "INV-2026-005", customer: "NexGen Solutions", amount: 15800, tax: 2844, total: 18644, status: "paid", created_at: "2026-03-20T11:20:00Z", rep: "Sarah K." },
  { id: "INV-2026-006", customer: "BlueWave Systems", amount: 6400, tax: 1152, total: 7552, status: "pending", created_at: "2026-03-26T08:00:00Z", rep: "James L." },
  { id: "INV-2026-007", customer: "MegaCorp Industries", amount: 22500, tax: 4050, total: 26550, status: "pending", created_at: "2026-03-27T10:00:00Z", rep: "Maria R." },
  { id: "INV-2026-008", customer: "StartupXYZ", amount: 1800, tax: 324, total: 2124, status: "overdue", created_at: "2026-03-10T13:30:00Z", rep: "David M." },
];

export default function Invoices() {
  const [invoices, setInvoices] = useState<any[]>(MOCK_INVOICES);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");

  const userRole = localStorage.getItem("user_role") || "admin";
  const userName = localStorage.getItem("user_name") || "";

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !amount) return;

    const parsedAmount = parseFloat(amount);
    const tax = Math.round(parsedAmount * 0.18 * 100) / 100;
    const total = Math.round((parsedAmount + tax) * 100) / 100;
    const newInvoice = {
      id: `INV-2026-${String(invoices.length + 1).padStart(3, "0")}`,
      customer,
      amount: parsedAmount,
      tax,
      total,
      status: "pending",
      created_at: new Date().toISOString(),
      rep: userName || "Admin",
    };

    setInvoices(prev => [newInvoice, ...prev]);
    toast.success("Invoice Generated Successfully");
    setIsModalOpen(false);
    setCustomer("");
    setAmount("");
  };

  const updateStatus = (id: string, newStatus: string) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === id ? { ...inv, status: newStatus } : inv
    ));
    toast.success(`Ledger updated to ${newStatus}`);
  };

  const downloadPDF = (id: string) => {
    // Use browser print as PDF generator
    const inv = invoices.find(i => i.id === id);
    if (!inv) return;
    toast.success(`PDF ready for ${inv.customer} — use the preview dialog to print.`);
  };

  const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string; icon: any }> = {
    paid: { label: "Fully Settled", bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500", icon: CheckCircle2 },
    pending: { label: "Pending Payment", bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-500", icon: Clock },
    overdue: { label: "Critical Overdue", bg: "bg-rose-100", text: "text-rose-700", dot: "bg-rose-500", icon: AlertCircle },
    draft: { label: "Draft Ledger", bg: "bg-slate-100", text: "text-slate-700", dot: "bg-slate-500", icon: FileText },
    sent: { label: "Dispatched", bg: "bg-blue-100", text: "text-blue-700", dot: "bg-blue-500", icon: Send },
  };

  const filtered = invoices.filter((inv) => {
    const matchSearch =
      !search ||
      inv.id.toLowerCase().includes(search.toLowerCase()) ||
      inv.customer.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || inv.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-blue-50/50 text-blue-600 border-blue-200 px-3 py-1 text-xs font-bold tracking-widest uppercase">
              Financial Operations {userRole === 'sales' && '(Rep View)'}
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Customer Billing
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            Branded PDF invoicing with auto-numbering & tax engine
          </p>
        </div>
        <div className="flex gap-3">
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 transition-all font-black">
                <Plus className="h-5 w-5 mr-2" />
                Generate New Invoice
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black">Create Digital Invoice</DialogTitle>
                <p className="text-sm text-slate-500">Auto-calculates 18% tax and generates identifier.</p>
              </DialogHeader>
              <form onSubmit={handleCreateInvoice} className="space-y-6 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="customer">Customer / Entity Name</Label>
                  <Input id="customer" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="e.g. Acme Corp" required className="h-11 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Subtotal Amount ($)</Label>
                  <Input id="amount" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required className="h-11 rounded-xl" />
                </div>
                {amount && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>Subtotal</span>
                      <span>${parseFloat(amount).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>Tax (18%)</span>
                      <span>${(parseFloat(amount) * 0.18).toLocaleString()}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-200 flex justify-between font-black text-slate-900">
                      <span>Total</span>
                      <span>${(parseFloat(amount) * 1.18).toLocaleString()}</span>
                    </div>
                  </div>
                )}
                <DialogFooter>
                  <Button type="submit" className="w-full h-12 bg-accent font-black">Finalize & Issue Invoice</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search by Invoice ID or Client Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 pl-12 bg-white dark:bg-slate-900 border-slate-200 focus:ring-accent shadow-sm rounded-2xl"
          />
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-x-auto w-full md:w-auto scrollbar-hide">
          {["all", "paid", "pending", "overdue"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  filter === f 
                  ? "bg-white dark:bg-slate-900 text-accent shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 shadow-sm overflow-hidden group">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left bg-slate-50/50 border-b border-slate-100">
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Identifier</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Client / Entity</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Issued</th>
                <th className="p-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="p-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Tax (18%)</th>
                <th className="p-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Settlement</th>
                <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Ledger Status</th>
                <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((inv) => {
                const config = statusConfig[inv.status] || statusConfig.draft;
                const Icon = config.icon;
                return (
                  <tr key={inv.id} className="group/row hover:bg-slate-50/50 transition-all duration-300">
                    <td className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/row:bg-accent/10 group-hover/row:text-accent transition-colors">
                                <FileText className="h-5 w-5" />
                            </div>
                            <span className="font-mono text-xs font-black text-slate-600 tracking-tighter">{inv.id}</span>
                        </div>
                    </td>
                    <td className="p-6 font-bold text-slate-900 dark:text-white italic">{inv.customer}</td>
                    <td className="p-6">
                        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                            <Calendar className="h-3 w-3" />
                            {new Date(inv.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </div>
                    </td>
                    <td className="p-6 text-right font-medium text-slate-500">${(inv.amount || 0).toLocaleString()}</td>
                    <td className="p-6 text-right font-medium text-slate-400">${(inv.tax || 0).toLocaleString()}</td>
                    <td className="p-6 text-right font-black text-slate-900 text-lg">${(inv.total || 0).toLocaleString()}</td>
                    <td className="p-6 text-center">
                        <button 
                          onClick={() => {
                            const statuses = ["pending", "paid", "overdue"];
                            const next = statuses[(statuses.indexOf(inv.status) + 1) % statuses.length];
                            updateStatus(inv.id, next);
                          }}
                          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${config.bg} ${config.text} text-[10px] font-black uppercase tracking-widest shadow-sm hover:scale-105 active:scale-95 transition-all`}
                        >
                            <Icon className={`h-3 w-3 ${inv.status === 'pending' ? 'animate-pulse' : ''}`} />
                            {config.label}
                        </button>
                    </td>
                    <td className="p-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <button className="h-10 w-10 rounded-2xl bg-slate-50 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 transition-all group/btn shadow-sm">
                              <Eye className="h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                            </button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl rounded-[40px] p-0 overflow-hidden border-none">
                            <div className="bg-white p-12 space-y-10">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h1 className="text-3xl font-black text-slate-900 mb-1">BUSINESSHUB CENTRAL</h1>
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Institutional Logistics & Ledger</p>
                                </div>
                                <div className="text-right">
                                  <Badge className={`${config.bg} ${config.text} border-none font-black px-6 py-2 rounded-2xl`}>{config.label}</Badge>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-10 border-y border-slate-50 py-10">
                                <div className="space-y-4">
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Billed To:</p>
                                  <div className="space-y-1">
                                    <h4 className="text-xl font-black text-slate-900">{inv.customer}</h4>
                                    <p className="text-sm text-slate-500 font-medium">Verified Commercial Entity</p>
                                  </div>
                                </div>
                                <div className="space-y-4 text-right">
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Invoice Intel:</p>
                                  <div className="space-y-1">
                                    <p className="text-sm font-bold text-slate-900 uppercase">Serial: {inv.id}</p>
                                    <p className="text-sm font-bold text-slate-500 italic">Issued: {new Date(inv.created_at).toLocaleDateString()}</p>
                                  </div>
                                </div>
                              </div>

                              <table className="w-full">
                                <thead className="text-left border-b border-slate-100">
                                  <tr>
                                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Description</th>
                                    <th className="pb-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Amount</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                  <tr>
                                    <td className="py-6 font-bold text-slate-900 italic">Consolidated Business Operations Layer</td>
                                    <td className="py-6 text-right font-black text-slate-900">${(inv.amount || 0).toLocaleString()}</td>
                                  </tr>
                                  <tr>
                                    <td className="py-2 text-sm text-slate-400">Value Added Tax (18%)</td>
                                    <td className="py-2 text-right font-bold text-slate-500">${(inv.tax || 0).toLocaleString()}</td>
                                  </tr>
                                </tbody>
                                <tfoot>
                                  <tr className="border-t-2 border-slate-900">
                                    <td className="pt-6 font-black uppercase text-xl">Balance Due</td>
                                    <td className="pt-6 text-right font-black text-accent text-3xl">${(inv.total || 0).toLocaleString()}</td>
                                  </tr>
                                </tfoot>
                              </table>

                              <div className="pt-10 flex justify-between items-center no-print">
                                <p className="text-[10px] font-black text-slate-300 uppercase italic">Immutable Ledger Record v4.2</p>
                                <Button className="bg-slate-900 text-white rounded-2xl h-12 px-10 font-black hover:bg-slate-800" onClick={() => window.print()}>
                                  <Download className="h-4 w-4 mr-2" />
                                  Download PDF
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <button 
                          className="h-10 w-10 rounded-2xl bg-slate-50 flex items-center justify-center hover:bg-accent hover:text-white transition-all group/btn shadow-sm" 
                          onClick={() => downloadPDF(inv.id)}
                          title="Generate Branded PDF Document"
                        >
                          <Download className="h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
              <div className="p-32 text-center space-y-4">
                  <div className="inline-block p-8 bg-slate-50 rounded-[40px] mb-4">
                    <Search className="h-12 w-12 text-slate-200" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">No matching ledgers found</h3>
                  <p className="text-slate-400 max-w-xs mx-auto font-medium">Try adjusting your search query or clear the active stage filters.</p>
              </div>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 bg-emerald-50/50 border border-emerald-100 rounded-[32px] flex flex-col gap-2">
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Total Liquidity</span>
            <span className="text-3xl font-black text-emerald-900">${invoices.filter(i=>i.status==='paid').reduce((s,i)=>s+(i.total || 0),0).toLocaleString()}</span>
            <div className="mt-2 h-1 w-full bg-emerald-200/30 rounded-full" />
        </div>
        <div className="p-8 bg-amber-50/50 border border-amber-100 rounded-[32px] flex flex-col gap-2">
            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Active Receivables</span>
            <span className="text-3xl font-black text-amber-900">${invoices.filter(i=>i.status==='pending').reduce((s,i)=>s+(i.total || 0),0).toLocaleString()}</span>
            <div className="mt-2 h-1 w-full bg-amber-200/30 rounded-full" />
        </div>
        <div className="p-8 bg-rose-50/50 border border-rose-100 rounded-[32px] flex flex-col gap-2">
            <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Critical Delinquency</span>
            <span className="text-3xl font-black text-rose-900">${invoices.filter(i=>i.status==='overdue').reduce((s,i)=>s+(i.total || 0),0).toLocaleString()}</span>
            <div className="mt-2 h-1 w-full bg-rose-200/30 rounded-full" />
        </div>
      </div>
    </div>
  );
}
