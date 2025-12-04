import { useLocation, Link } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  Activity,
  BarChart3,
  FlaskConical,
  Database,
  Bell,
  Users,
  BookOpen,
  Settings,
  ChevronUp,
  Brain,
  UserRound,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { title: "Overview", icon: LayoutDashboard, path: "/" },
  { title: "Patients", icon: UserRound, path: "/patients" },
  { title: "Live Monitoring", icon: Activity, path: "/monitoring" },
  { title: "Historical Analysis", icon: BarChart3, path: "/historical" },
  { title: "Model Lab", icon: FlaskConical, path: "/model-lab" },
  { title: "Data Manager", icon: Database, path: "/data" },
  { title: "Alerts & Rules", icon: Bell, path: "/alerts" },
  { title: "Collaboration", icon: Users, path: "/collaboration" },
  { title: "Documentation", icon: BookOpen, path: "/docs" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

const userRoles = ["Researcher", "Data Scientist", "Clinician", "Admin"];

export function AppSidebar() {
  const [location] = useLocation();
  const [currentRole, setCurrentRole] = useState("Researcher");

  return (
    <Sidebar data-testid="app-sidebar">
      <SidebarHeader className="p-4 border-b">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg">NeuroGuard</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location === item.path || 
                  (item.path !== "/" && location.startsWith(item.path));
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <Link href={item.path}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                        {item.title === "Alerts & Rules" && (
                          <Badge variant="destructive" className="ml-auto text-xs">
                            3
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  className="w-full"
                  data-testid="button-user-menu"
                >
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="text-xs">DS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">Dr. Smith</div>
                    <div className="text-xs text-muted-foreground">{currentRole}</div>
                  </div>
                  <ChevronUp className="w-4 h-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {userRoles.map((role) => (
                  <DropdownMenuItem
                    key={role}
                    onClick={() => setCurrentRole(role)}
                    data-testid={`role-${role.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {role}
                    {currentRole === role && (
                      <Badge variant="secondary" className="ml-auto text-xs">
                        Current
                      </Badge>
                    )}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem data-testid="button-sign-out">
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
