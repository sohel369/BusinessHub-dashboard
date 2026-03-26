import { useState, useEffect } from "react";
import { Search, Plus, AlertTriangle, Package, Barcode, Trash2, ArrowUpDown, ChevronRight, Activity, DollarSign, Box, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function Inventory() {
  const [inventory, setInventory] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  
  // Edit State
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [newStockVal, setNewStockVal] = useState("");

  // Create State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", sku: "", category: "Widgets", stock: 0, threshold: 10, price: 0 });

  const userRole = localStorage.getItem("user_role") || "admin";

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8000/api/inventory");
      const data = await response.json();
      setInventory(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching inventory:", error);
      toast.error("Cloud Asset Sync Failed");
    }
  };

  useEffect(() => {
    fetchInventory();
    const socket = new WebSocket("ws://localhost:8000/ws");
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === "UPDATE_DASHBOARD") {
        fetchInventory();
      }
    };
    return () => socket.close();
  }, []);

  const handleUpdateStock = async (sku: string, updates: any) => {
    try {
      const response = await fetch(`http://localhost:8000/api/inventory/${sku}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (response.ok) {
        toast.info(`Inventory recalibrated: ${sku}`, {
            icon: <Activity className="h-4 w-4 text-accent" />
        });
        fetchInventory();
        setIsEditOpen(false);
      }
    } catch (error) {
      toast.error("System Override Failed");
    }
  };

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8000/api/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      if (response.ok) {
        toast.success("New SKU Ingested Into Core");
        setIsCreateOpen(false);
        fetchInventory();
      } else {
        const err = await response.json();
        toast.error(err.detail || "Ingestion Error");
      }
    } catch (error) {
       toast.error("Backend Connection Severed");
    }
  };

  const simulateBarcodeScan = () => {
    if (inventory.length === 0) return;
    const randomItem = inventory[Math.floor(Math.random() * inventory.length)];
    handleUpdateStock(randomItem.sku, { stock: randomItem.stock + 1 });
    toast.success(`Optical Scan: ${randomItem.name}`, {
        description: "Unit count incremented via virtual sensor"
    });
  };

  const filtered = inventory.filter((item) => {
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || item.status === filter;
    return matchSearch && matchFilter;
  });

  const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
    ok: { label: "OPTIMAL", bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500" },
    low: { label: "LOW STOCK", bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-500" },
    critical: { label: "CRITICAL", bg: "bg-rose-100", text: "text-rose-700", dot: "bg-rose-500" },
  };

  if (loading && inventory.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="h-16 w-16 rounded-full border-b-2 border-accent animate-spin" />
        <p className="text-sm font-bold tracking-widest uppercase text-slate-400">Synchronizing Global Inventory...</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="bg-emerald-50/50 text-emerald-600 border-emerald-200 px-3 py-1 text-xs font-bold tracking-widest uppercase">
              Supply Chain Core {userRole !== 'admin' && '(Read-Only Ops)'}
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Asset Management
          </h1>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <Box className="h-5 w-5 text-accent" />
            Precise stock tracking with digital barcode integration
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-12 px-6 border-slate-200 hover:bg-slate-50 transition-all shadow-sm font-bold" onClick={simulateBarcodeScan}>
            <Barcode className="h-4 w-4 mr-2" />
            V-Scan Barcode
          </Button>
          {(userRole === 'admin' || userRole === 'warehouse') && (
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogTrigger asChild>
                    <Button className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/20 transition-all font-black">
                        <Plus className="h-5 w-5 mr-2" />
                        Ingest New SKU
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] rounded-3xl">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black italic">SKU INGESTION PROTOCOL</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreateItem} className="grid grid-cols-2 gap-4 py-4">
                        <div className="col-span-2 space-y-2">
                            <Label>Product Name</Label>
                            <Input placeholder="Enter high-level name" required value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                            <Label>Serial SKU / Barcode</Label>
                            <Input placeholder="Hub-ID-XXX" required value={newItem.sku} onChange={e => setNewItem({...newItem, sku: e.target.value})} className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                            <Label>Classification</Label>
                            <Input placeholder="Category..." required value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                            <Label>Initial Stock</Label>
                            <Input type="number" required value={newItem.stock} onChange={e => setNewItem({...newItem, stock: parseInt(e.target.value)})} className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                            <Label>MSRP Price ($)</Label>
                            <Input type="number" step="0.01" required value={newItem.price} onChange={e => setNewItem({...newItem, price: parseFloat(e.target.value)})} className="rounded-xl" />
                        </div>
                        <Button type="submit" className="col-span-2 h-12 bg-accent font-black mt-4">COMMIT TO LEDGER</Button>
                    </form>
                </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search by SKU, Category, or Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 pl-12 bg-white dark:bg-slate-900 border-slate-200 focus:ring-accent shadow-sm rounded-2xl"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left bg-slate-50/50 border-b border-slate-100">
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Asset Details</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital SKU</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Unit Count</th>
                <th className="p-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">MSRP Price</th>
                <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Lifecycle</th>
                {(userRole === 'admin' || userRole === 'warehouse') && <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Override</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((item) => {
                const status = statusConfig[item.status];
                return (
                  <tr key={item.id} className="group hover:bg-slate-50/50 transition-all duration-300">
                    <td className="p-6">
                        <div className="font-black text-slate-900 italic">{item.name}</div>
                        <div className="text-[10px] font-bold text-slate-400 tracking-wider h-4">{item.category}</div>
                    </td>
                    <td className="p-6">
                        <span className="font-mono text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{item.sku}</span>
                    </td>
                    <td className="p-6 text-right">
                        <span className={`text-2xl font-black ${item.status !== 'ok' ? 'text-rose-600' : 'text-slate-900'}`}>{item.stock}</span>
                    </td>
                    <td className="p-6 text-right font-black text-slate-900">${item.price.toFixed(2)}</td>
                    <td className="p-6 text-center">
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${status.bg} ${status.text} text-[10px] font-black uppercase tracking-widest`}>
                            <div className={`h-1.5 w-1.5 rounded-full ${status.dot} ${item.status !== 'ok' ? 'animate-ping' : ''}`} />
                            {status.label}
                        </div>
                    </td>
                    {(userRole === 'admin' || userRole === 'warehouse') && (
                        <td className="p-6 text-center">
                            <Button 
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setEditingItem(item);
                                    setNewStockVal(item.stock.toString());
                                    setIsEditOpen(true);
                                }}
                                className="h-9 px-4 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm font-bold text-[10px]"
                            >
                                <Edit3 className="h-3 w-3 mr-2" />
                                ADJUST
                            </Button>
                        </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjustment Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-black">Manual Stock Calibration</DialogTitle>
             <p className="text-sm text-slate-500 font-medium">Overriding digital ledger for {editingItem?.name}</p>
          </DialogHeader>
          <div className="py-6 flex flex-col items-center gap-4">
              <div className="text-center">
                  <span className="text-xs font-black text-slate-400 uppercase block mb-1">Current Count</span>
                  <span className="text-5xl font-black text-slate-900">{editingItem?.stock}</span>
              </div>
              <Activity className="h-8 w-8 text-slate-200" />
              <div className="w-full space-y-2">
                 <Label>Enter Verified Stock Level</Label>
                 <Input 
                    type="number" 
                    value={newStockVal} 
                    onChange={e => setNewStockVal(e.target.value)} 
                    className="h-12 text-center text-2xl font-black rounded-2xl" 
                 />
              </div>
          </div>
          <DialogFooter>
             <Button 
                onClick={() => handleUpdateStock(editingItem.sku, { stock: parseInt(newStockVal) })} 
                className="w-full h-12 bg-accent font-black rounded-2xl"
             >
                 COMMIT CALIBRATION
             </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
