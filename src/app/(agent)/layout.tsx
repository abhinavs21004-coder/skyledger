import React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { PlaneTakeoff, LayoutDashboard, Ticket, FileText, CreditCard, LogOut, PlusCircle } from "lucide-react";

export default function AgentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b bg-card w-full h-16 flex items-center px-6 shadow-sm">
        <div className="flex items-center gap-2">
          <PlaneTakeoff className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">SkyLedger Agent</span>
        </div>
        
        <nav className="hidden md:flex flex-1 ml-10 space-x-6">
          <TopNavItem href="/agent/dashboard" icon={<LayoutDashboard size={16} />} label="Dashboard" />
          <TopNavItem href="/agent/book-flight" icon={<PlusCircle size={16} />} label="Book Flight" />
          <TopNavItem href="/agent/bookings" icon={<Ticket size={16} />} label="My Bookings" />
          <TopNavItem href="/agent/invoices" icon={<FileText size={16} />} label="Invoices" />
          <TopNavItem href="/agent/payments" icon={<CreditCard size={16} />} label="Payments" />
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
            <LogOut size={16} />
            <span className="hidden sm:inline">Sign out</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-6 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}

function TopNavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-sm font-medium hover:text-primary text-muted-foreground transition-colors">
      {icon}
      {label}
    </Link>
  );
}
