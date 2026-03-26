import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import CRMLayout from "@/components/CRMLayout";
import Dashboard from "@/pages/Dashboard";
import Sales from "@/pages/Sales";
import Inventory from "@/pages/Inventory";
import Invoices from "@/pages/Invoices";
import Reports from "@/pages/Reports";
import Users from "@/pages/Users";
import Customers from "@/pages/Customers";
import CRMSettings from "@/pages/CRMSettings";
import AdminControl from "@/pages/AdminControl";
import Login from "@/pages/Login";
import SignUp from "@/pages/SignUp";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        localStorage.setItem("business_hub_token", user.uid);
        const email = user.email || "";
        let role = "sales";
        if (email.includes("admin")) role = "admin";
        if (email.includes("warehouse")) role = "warehouse";

        localStorage.setItem("user_role", role);
        localStorage.setItem("user_name", user.displayName || email.split("@")[0]);
      } else {
        localStorage.removeItem("business_hub_token");
        localStorage.removeItem("user_role");
        localStorage.removeItem("user_name");
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route element={<CRMLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/admin" element={<AdminControl />} />
              <Route path="/users" element={<Users />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/settings" element={<CRMSettings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
