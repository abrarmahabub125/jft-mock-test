import { Home, FileText, BookOpen, LayoutDashboard } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/mock-tests", label: "Mock Tests", icon: FileText },
  { to: "/practice", label: "Practice", icon: BookOpen },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
];
