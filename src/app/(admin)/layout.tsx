import React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle"; // I will create this
import { PlaneTakeoff, LayoutDashboard, ScrollText, BadgeDollarSign, BookOpen, Users, LogOut, Receipt } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-2 border-b">
          <PlaneTakeoff className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold tracking-tight">SkyLedger Admin</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <NavItem href="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem href="/gl" icon={<BookOpen size={18} />} label="GL Accounts" />
          <NavItem href="/journals" icon={<ScrollText size={18} />} label="Journal Entries" />
          <NavItem href="/revenue" icon={<BadgeDollarSign size={18} />} label="Revenue Rec" />
          <NavItem href="/agents" icon={<Users size={18} />} label="Travel Agents" />
          <NavItem href="/invoices" icon={<Receipt size={18} />} label="Invoices" />
        </nav>

        <div className="p-4 border-t flex flex-col gap-4">
          <ThemeToggle />
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
            <LogOut size={18} />
            Sign out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
      {icon}
      {label}
    </Link>
  );
}
