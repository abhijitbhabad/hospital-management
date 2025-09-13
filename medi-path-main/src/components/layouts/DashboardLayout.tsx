import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Hospital,
  Users,
  Calendar,
  FileText,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  Stethoscope,
  UserCheck
} from "lucide-react";

interface NavigationItem {
  label: string;
  icon: React.ComponentType<any>;
  path: string;
  roles: string[];
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    icon: Hospital,
    path: "/dashboard",
    roles: ["admin", "receptionist", "doctor"]
  },
  {
    label: "Patient Management",
    icon: Users,
    path: "/dashboard/patients",
    roles: ["admin", "receptionist"]
  },
  {
    label: "Appointments",
    icon: Calendar,
    path: "/dashboard/appointments",
    roles: ["admin", "receptionist"]
  },
  {
    label: "My Schedule",
    icon: Stethoscope,
    path: "/dashboard/schedule",
    roles: ["doctor"]
  },
  {
    label: "Billing",
    icon: CreditCard,
    path: "/dashboard/billing",
    roles: ["admin", "receptionist"]
  },
  {
    label: "Reports",
    icon: FileText,
    path: "/dashboard/reports",
    roles: ["admin"]
  },
  {
    label: "User Management",
    icon: UserCheck,
    path: "/dashboard/users",
    roles: ["admin"]
  },
  {
    label: "Settings",
    icon: Settings,
    path: "/dashboard/settings",
    roles: ["admin"]
  }
];

interface DashboardLayoutProps {
  userRole?: string;
  userName?: string;
}

export function DashboardLayout({ userRole = "admin", userName = "Dr. Admin" }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const filteredNavigation = navigationItems.filter(item => 
    item.roles.includes(userRole)
  );

  const isActivePath = (path: string) => location.pathname === path;

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin": return "bg-emergency text-emergency-foreground";
      case "doctor": return "bg-accent text-accent-foreground";
      case "receptionist": return "bg-primary text-primary-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const handleLogout = () => {
    toast({
      title: "Logout",
      description: "You have been logged out successfully.",
    });
    // In a real app, this would clear authentication tokens and redirect to login
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-soft">
        <div className="flex h-16 items-center px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mr-4"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
          
          <div className="flex items-center space-x-2">
            <Hospital className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-foreground">HealthCare ERP</h1>
          </div>

          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-foreground">{userName}</span>
              <Badge className={getRoleBadgeColor(userRole)}>
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </Badge>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`sticky top-16 h-[calc(100vh-4rem)] border-r bg-card transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-0 overflow-hidden"
        }`}>
          <nav className="p-4 space-y-2">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = isActivePath(item.path);
              
              return (
                <Button
                  key={item.path}
                  variant={isActive ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    isActive ? "shadow-medical" : ""
                  }`}
                  onClick={() => navigate(item.path)}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {item.label}
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}