import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Sun, Moon, Download } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  title: string;
  showExport?: boolean;
  onExport?: () => void;
}

export function Header({ title, showExport, onExport }: HeaderProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [notifications] = useState([
    { id: "1", message: "High seizure risk detected", time: "2 min ago", unread: true },
    { id: "2", message: "Model training completed", time: "1 hour ago", unread: true },
    { id: "3", message: "New dataset uploaded", time: "3 hours ago", unread: false },
  ]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="h-14 border-b bg-background flex items-center justify-between gap-4 px-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        {showExport && (
          <Button
            variant="outline"
            size="sm"
            onClick={onExport}
            data-testid="button-export-report"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              data-testid="button-notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs"
                >
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((notif) => (
              <DropdownMenuItem
                key={notif.id}
                className="flex flex-col items-start gap-1"
                data-testid={`notification-${notif.id}`}
              >
                <div className="flex items-center gap-2 w-full">
                  {notif.unread && (
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  )}
                  <span className={notif.unread ? "font-medium" : ""}>
                    {notif.message}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground pl-4">
                  {notif.time}
                </span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-primary">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
        >
          {theme === "light" ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </Button>
      </div>
    </header>
  );
}
