"use client"

import React from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Send, Download } from "lucide-react"

const mockAdminInvoices = [
  { id: "INV-2025-003847", agent: "American Express GBT", date: "2025-03-15", due: "2025-03-29", totalDue: 9272.92, status: "UNPAID" },
  { id: "INV-2025-003848", agent: "Expedia Partner", date: "2025-03-15", due: "2025-03-29", totalDue: 145890.10, status: "UNPAID" },
  { id: "INV-2025-003831", agent: "Cruise Planners", date: "2025-03-08", due: "2025-03-22", totalDue: 4500.00, status: "OVERDUE" },
  { id: "INV-2025-003822", agent: "American Express GBT", date: "2025-03-08", due: "2025-03-22", totalDue: 11703.00, status: "PAID" },
  { id: "INV-2025-003821", agent: "Expedia Partner", date: "2025-03-08", due: "2025-03-22", totalDue: 245000.00, status: "PAID" },
  { id: "INV-2025-003755", agent: "AAA Travel", date: "2025-03-01", due: "2025-03-15", totalDue: 14200.00, status: "PAID" },
  { id: "INV-2025-003850", agent: "Flight Centre Travel Group", date: "2025-03-22", due: "2025-04-05", totalDue: 89450.00, status: "UNPAID" },
  { id: "INV-2025-003851", agent: "Direct Travel", date: "2025-03-22", due: "2025-04-05", totalDue: 32100.25, status: "UNPAID" },
  { id: "INV-2025-003825", agent: "Corporate Travel Management", date: "2025-03-08", due: "2025-03-22", totalDue: 55000.00, status: "OVERDUE" },
  { id: "INV-2025-003760", agent: "Omega World Travel", date: "2025-03-01", due: "2025-03-15", totalDue: 8900.00, status: "PAID" },
  { id: "INV-2025-003761", agent: "Main Street Travel", date: "2025-03-01", due: "2025-03-15", totalDue: 1250.50, status: "PAID" },
]

export default function AdminInvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">ARC Settlements & Invoices</h1>
          <p className="text-muted-foreground mt-1">Manage weekly billing to Travel Agents via the ARC/BSP settlement plan.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export AR Report
          </Button>
          <Button className="gap-2">
            <Send className="h-4 w-4" /> Generate Settlement Batch
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b space-y-4 pb-4 bg-muted/20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search invoice # or agency..." className="pl-8 bg-background" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Travel Agency</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Net Amount Due</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAdminInvoices.map((inv) => (
                <TableRow key={inv.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <TableCell className="font-semibold text-primary/80">{inv.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{inv.agent}</TableCell>
                  <TableCell className="text-muted-foreground">{inv.date}</TableCell>
                  <TableCell className={inv.status === "UNPAID" || inv.status === "OVERDUE" ? "text-amber-600 font-medium dark:text-amber-400" : "text-muted-foreground"}>
                    {inv.due}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${inv.totalDue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    {inv.status === "PAID" 
                      ? <Badge variant="secondary" className="bg-emerald-100/50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Settled</Badge>
                      : inv.status === "OVERDUE"
                      ? <Badge variant="destructive">Overdue</Badge>
                      : <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 dark:bg-amber-900/10 dark:text-amber-400 dark:border-amber-900/50">Awaiting Payment</Badge>
                    }
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-xs">View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
