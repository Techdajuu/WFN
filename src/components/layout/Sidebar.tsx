import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";
import {
  Home,
  Table,
  Folder,
  FolderOpen,
  FileText,
  BookOpen,
  CreditCard,
  BarChart3,
  PieChart,
  ClipboardList,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { title: "Dashboard", icon: Home, path: "/" },
  { title: "Chart of Accounts", icon: Table, path: "/chart-of-accounts" },
  { title: "Projects", icon: Folder, path: "/projects" },
  { title: "Sub-Projects", icon: FolderOpen, path: "/sub-projects" },
  { title: "Journal Vouchers", icon: FileText, path: "/vouchers" },
  { title: "Ledgers", icon: BookOpen, path: "/ledger" },
  { title: "Trial Balance", icon: CreditCard, path: "/trial-balance" },
  { title: "Income & Expenditure", icon: BarChart3, path: "/income-expenditure" },
  { title: "Balance Sheet", icon: PieChart, path: "/balance-sheet" },
  { title: "Project Reports", icon: ClipboardList, path: "/project-reports" },
  { title: "Donor Reports", icon: Users, path: "/donor-reports" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-sidebar border-r border-sidebar-border transition-all duration-300 z-40",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
                  collapsed && "justify-center"
                )}
                activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm">{item.title}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-2 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className={cn(
              "w-full text-sidebar-foreground hover:bg-sidebar-accent",
              collapsed && "px-0"
            )}
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <>
                <ChevronLeft className="h-5 w-5 mr-2" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </aside>
  );
}
