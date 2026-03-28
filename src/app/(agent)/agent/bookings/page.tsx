"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Download, Search, Filter } from "lucide-react"

// Mock real-world data based on the Implementation Plan (Delta/Amex examples)
const mockBookings = [
  { id: "006-2481359701", pnr: "AMXGB1", route: "JFK-LHR", date: "2025-03-01", fare: 2845.00, taxes: 342.80, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359702", pnr: "AMXGB2", route: "LAX-NRT", date: "2025-03-02", fare: 3210.00, taxes: 298.40, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359703", pnr: "AMXGB3", route: "ORD-CDG", date: "2025-03-05", fare: 1895.00, taxes: 256.20, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359704", pnr: "AMXGB4", route: "ATL-SFO", date: "2025-02-28", fare: 385.00, taxes: 43.58, commRate: 0.06, status: "PAID" },
  { id: "006-2481359705", pnr: "AMXGB5", route: "SEA-DFW", date: "2025-02-25", fare: 298.00, taxes: 37.42, commRate: 0.06, status: "PAID" },
  { id: "006-2481359706", pnr: "AMXGB6", route: "MIA-EWR", date: "2025-02-15", fare: 412.00, taxes: 48.36, commRate: 0.06, status: "OVERDUE" },
  { id: "006-2481359707", pnr: "AMXGB7", route: "BOS-SFO", date: "2025-03-10", fare: 542.00, taxes: 54.18, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359708", pnr: "AMXGB8", route: "DEN-JFK", date: "2025-03-11", fare: 318.00, taxes: 39.94, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359709", pnr: "AMXGB9", route: "SFO-HNL", date: "2025-03-15", fare: 650.00, taxes: 62.50, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359710", pnr: "AMXG10", route: "JFK-MIA", date: "2025-03-18", fare: 250.00, taxes: 31.25, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359711", pnr: "AMXG11", route: "JFK-CDG", date: "2025-01-10", fare: 1250.00, taxes: 115.00, commRate: 0.06, status: "PAID" },
  { id: "006-2481359712", pnr: "AMXG12", route: "LAX-SYD", date: "2025-03-24", fare: 3450.00, taxes: 450.00, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359713", pnr: "AMXG13", route: "IAD-LHR", date: "2025-03-25", fare: 850.00, taxes: 120.00, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359714", pnr: "AMXG14", route: "ORD-FRA", date: "2025-03-26", fare: 1150.00, taxes: 135.00, commRate: 0.06, status: "UNPAID" },
  { id: "006-2481359715", pnr: "AMXG15", route: "IAH-GRU", date: "2025-02-05", fare: 2100.00, taxes: 185.00, commRate: 0.06, status: "PAID" },
]

export default function AgentBookingsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredBookings = mockBookings.filter(b => 
    b.pnr.includes(searchTerm.toUpperCase()) || 
    b.id.includes(searchTerm) || 
    b.route.includes(searchTerm.toUpperCase())
  )

  const unpaidCount = mockBookings.filter(b => b.status === "UNPAID" || b.status === "OVERDUE").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
          <p className="text-muted-foreground mt-1">Review your agency&apos;s airline ticket sales and commission rates.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <Tabs defaultValue="all" className="w-full">
          <CardHeader className="border-b space-y-4 pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <TabsList>
                <TabsTrigger value="all">All Bookings</TabsTrigger>
                <TabsTrigger value="unpaid">Unpaid / Open ({unpaidCount})</TabsTrigger>
                <TabsTrigger value="paid">Settled</TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search PNR, Ticket, Route..." 
                    className="w-[250px] pl-8 bg-background" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <TabsContent value="all" className="m-0 border-none">
              <BookingsTable data={filteredBookings} />
            </TabsContent>
            <TabsContent value="unpaid" className="m-0 border-none">
              <BookingsTable data={filteredBookings.filter(b => b.status === "UNPAID" || b.status === "OVERDUE")} />
            </TabsContent>
            <TabsContent value="paid" className="m-0 border-none">
              <BookingsTable data={filteredBookings.filter(b => b.status === "PAID")} />
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  )
}

function BookingsTable({ data }: { data: typeof mockBookings }) {
  return (
    <div className="rounded-md overflow-x-auto">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead>Ticket Number</TableHead>
            <TableHead>PNR</TableHead>
            <TableHead>Issue Date</TableHead>
            <TableHead>Route</TableHead>
            <TableHead className="text-right">Base Fare</TableHead>
            <TableHead className="text-right">Taxes</TableHead>
            <TableHead className="text-right bg-primary/5">Net Comm</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center h-24 text-muted-foreground">
                No bookings found matching your criteria.
              </TableCell>
            </TableRow>
          ) : (
            data.map((booking) => {
              const commissionAmount = booking.fare * booking.commRate;
              
              let statusBadge;
              switch (booking.status) {
                case "PAID":
                  statusBadge = <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">Settled via ARC</Badge>;
                  break;
                case "OVERDUE":
                  statusBadge = <Badge variant="destructive">Overdue</Badge>;
                  break;
                default:
                  statusBadge = <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 dark:bg-amber-900/10 dark:text-amber-400 dark:border-amber-900/50">Open Invoice</Badge>;
              }

              return (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>{booking.pnr}</TableCell>
                  <TableCell className="text-muted-foreground">{booking.date}</TableCell>
                  <TableCell>{booking.route}</TableCell>
                  <TableCell className="text-right">${booking.fare.toLocaleString('en-US', { minimumFractionDigits: 2 })}</TableCell>
                  <TableCell className="text-right text-muted-foreground">${booking.taxes.toLocaleString('en-US', { minimumFractionDigits: 2 })}</TableCell>
                  <TableCell className="text-right font-medium text-emerald-600 dark:text-emerald-400 bg-primary/5">
                    ${commissionAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>{statusBadge}</TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
