import { ReactNode, useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { 
  Building2, 
  LayoutDashboard, 
  FileText, 
  Home, 
  CreditCard, 
  Wrench, 
  Bell, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  UserCircle
} from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import { type User } from "@/data/dummyData";

type UserRole = "student" | "warden" | "porter" | "admin";

interface DashboardLayoutProps {
  children: ReactNode;
  role: UserRole;
  user: User;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const navigationItems = {
  student: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "application", label: "Application", icon: FileText },
    { id: "room", label: "My Room", icon: Home },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "maintenance", label: "Maintenance", icon: Wrench },
    { id: "notices", label: "Notices", icon: Bell },
    { id: "profile", label: "My Profile", icon: UserCircle },
  ],
  warden: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "applications", label: "Applications", icon: FileText },
    { id: "allocation", label: "Room Allocation", icon: Home },
    { id: "maintenance", label: "Maintenance", icon: Wrench },
    { id: "occupancy", label: "Occupancy", icon: Users },
    { id: "notices", label: "Notices", icon: Bell },
  ],
  porter: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "residents", label: "Residents", icon: Users },
    { id: "visitors", label: "Visitor Log", icon: FileText },
    { id: "checkins", label: "Check-ins", icon: Home },
  ],
  admin: [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "hostels", label: "Hostel Config", icon: Building2 },
    { id: "users", label: "User Management", icon: Users },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ],
};

const roleNames = {
  student: "Student",
  warden: "Warden",
  porter: "Porter",
  admin: "Administrator",
};

export function DashboardLayout({ children, role, user, currentPage, onNavigate, onLogout }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const items = navigationItems[role];

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-6 h-6 text-primary" />
          <span className="font-medium">Hostel System</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-40 transform transition-transform duration-200 ease-in-out",
          "lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center gap-3 px-6 border-b border-border">
            <img 
              src="https://images.unsplash.com/photo-1630386226447-af0a955c1009?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwbG9nbyUyMGdoYW5hfGVufDF8fHx8MTc2ODQ4MTk4NHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="University Logo"
              className="w-10 h-10 object-contain"
            />
            <div>
              <div className="font-medium">Hostel System</div>
              <div className="text-xs text-muted-foreground">{roleNames[role]}</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted text-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 mb-3">
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{user.name}</div>
                <div className="text-xs text-muted-foreground truncate">{user.email}</div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen pt-16 lg:pt-0">
        <div className="p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}