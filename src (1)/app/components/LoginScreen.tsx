import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Building2, AlertCircle } from "lucide-react";
import { authenticateUser, type User } from "@/data/dummyData";
import { toast } from "sonner";

type UserRole = "student" | "warden" | "porter" | "admin";

interface LoginScreenProps {
  onLogin: (role: UserRole, user: User) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const user = authenticateUser(email, password);
      
      if (user) {
        toast.success(`Welcome back, ${user.name}!`);
        onLogin(user.role, user);
      } else {
        toast.error("Invalid email or password. Please try again.");
      }
      
      setIsLoading(false);
    }, 500);
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1549881567-c622c1080d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3N0ZWwlMjByb29tJTIwZG9ybWl0b3J5fGVufDF8fHx8MTc2ODQ4MTk4NHww&ixlib=rb-4.1.0&q=80&w=1080)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      
      <Card className="w-full max-w-md shadow-2xl relative z-10 border-2 border-primary/20">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <div className="p-4 bg-white rounded-xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1630386226447-af0a955c1009?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwbG9nbyUyMGdoYW5hfGVufDF8fHx8MTc2ODQ4MTk4NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="University Logo"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl">University Hostel System</CardTitle>
            <CardDescription>Sign in to your account to continue</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email / Student ID</Label>
              <Input
                id="email"
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-input-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-input-background"
              />
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>

            <div className="text-center">
              <button
                type="button"
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-muted rounded-lg space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Demo Credentials</span>
            </div>
            <div className="text-xs space-y-1 text-muted-foreground">
              <p><strong>Student:</strong> kmensah@gctu.edu.gh / student123</p>
              <p><strong>Warden:</strong> eadjei@gctu.edu.gh / warden123</p>
              <p><strong>Porter:</strong> equartey@gctu.edu.gh / porter123</p>
              <p><strong>Admin:</strong> admin@gctu.edu.gh / admin123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}