import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { TrendingUp, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // In a real app, you'd fetch the role from a database
      // For this demo, let's map roles to email domains or subnets
      let role = "sales";
      if (email.includes("admin")) role = "admin";
      if (email.includes("warehouse")) role = "warehouse";

      localStorage.setItem("business_hub_token", user.uid); // Using UID as token for now
      localStorage.setItem("user_role", role);
      localStorage.setItem("user_name", user.displayName || email.split("@")[0]);

      toast.success(`Welcome back, ${email}!`);
      navigate("/");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to authenticate with Firebase.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent/20 opacity-90" />
        <div className="relative z-10 max-w-md text-primary-foreground">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center shadow-lg">
              <TrendingUp className="h-6 w-6 text-accent-foreground" />
            </div>
            <span className="text-3xl font-bold tracking-tight text-white font-sans">BusinessHub Central</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Unified Business Control
          </h1>
          <p className="text-primary-foreground/70 text-lg">
            Secured by Firebase Cloud Authentication. Real-time Sales, Precise Inventory, and Professional Invoicing.
          </p>
          <div className="mt-12 flex gap-4">
            <div className="p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-2xl font-bold">Cloud</p>
              <p className="text-xs opacity-60">Auth System</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="text-2xl font-bold">BusinessHub</span>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-3xl font-bold tracking-tight">Login</h2>
            <p className="text-muted-foreground text-sm flex items-center gap-2 justify-center sm:justify-start">
              <Mail className="h-3 w-3" /> Secure Cloud Sign-In
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@businesshub.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 p-3 rounded-md border border-border/50">
              <Lock className="h-3 w-3" />
              <span>Login with your Firebase verified credentials.</span>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg font-semibold"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Sign In to Cloud Dashboard"}
            </Button>



            <p className="text-center text-sm text-muted-foreground mt-4">
              Don't have an account?{" "}
              <Link to="/signup" className="text-accent font-bold hover:underline">
                Register Here
              </Link>
            </p>
          </form>

        </div>
      </div>
    </div>
  );
}
