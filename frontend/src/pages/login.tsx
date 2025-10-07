import { useState } from "react";
import { useLocation } from "wouter";
import { Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { setAuthToken } from "@/lib/auth";

export default function LoginPage() {
  const [, navigate] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/auth/login", {
        username,
        password,
      });
      
      const data = await response.json();
      setAuthToken(data.user.id);
      
      toast({
        title: "Login successful",
        description: `Welcome ${data.user.username}!`,
      });
      
      // Redirect based on user type
      if (data.user.username === "admin") {
        navigate("/admin");
      } else {
        navigate("/menu");
      }
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen login-gradient flex items-center justify-center px-4 py-8 sm:py-0 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <Card className="w-full max-w-md shadow-2xl border border-border/60 backdrop-blur-sm bg-card/95 animate-scale-in relative z-10">
        <CardContent className="pt-8 pb-10 px-6 sm:px-10">
          <div className="text-center mb-10">
            <div className="w-20 h-20 mx-auto mb-5 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform duration-300">
              <Coffee className="text-2xl text-primary-foreground" size={36} />
            </div>
            <h2 className="text-3xl font-bold text-secondary mb-2" data-testid="login-title">Welcome Back</h2>
            <p className="text-sm text-muted-foreground sm:text-base" data-testid="login-subtitle">
              Sign in to your Chai-Fi account
            </p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2 animate-fade-in">
              <Label htmlFor="username" className="block text-sm font-semibold text-secondary">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-12 text-sm sm:text-base input-enhanced transition-all duration-200"
                data-testid="input-username"
                autoComplete="username"
                required
              />
            </div>
            <div className="space-y-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <Label htmlFor="password" className="block text-sm font-semibold text-secondary">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 text-sm sm:text-base pr-12 input-enhanced transition-all duration-200"
                  data-testid="input-password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-muted-foreground text-sm font-medium hover:text-primary transition-colors"
                  data-testid="button-toggle-password"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground py-3 rounded-lg font-semibold text-base sm:text-lg hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 btn-primary-enhanced animate-fade-in"
              style={{ animationDelay: '0.2s' }}
              disabled={isLoading}
              data-testid="button-sign-in"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 spinner-enhanced"></div>
                  Signing In...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
