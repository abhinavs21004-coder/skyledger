"use client"

import React from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Filter, LayoutGrid } from "lucide-react"

const mockAgents = [
  { id: "1", name: "Expedia Partner", arc: "05-1 2345 6", vol: 2400000000, tier: "Tier 1", override: "5%", status: "ACTIVE" },
  { id: "2", name: "American Express GBT", arc: "12-3 4567 8", vol: 8100000000, tier: "Tier 1", override: "6%", status: "ACTIVE" },
  { id: "3", name: "AAA Travel", arc: "23-4 5678 9", vol: 420000000, tier: "Tier 2", override: "3%", status: "ACTIVE" },
  { id: "4", name: "WorldTravel BTI", arc: "34-5 6789 0", vol: 650000000, tier: "Tier 2", override: "4%", status: "ACTIVE" },
  { id: "5", name: "Main Street Travel", arc: "45-6 7890 1", vol: 3200000, tier: "Tier 3", override: "1%", status: "ACTIVE" },
  { id: "6", name: "Cruise Planners", arc: "56-7 8901 2", vol: 85000000, tier: "Tier 3", override: "2%", status: "SUSPENDED" },
  { id: "7", name: "Flight Centre Travel Group", arc: "67-8 9012 3", vol: 1500000000, tier: "Tier 1", override: "5%", status: "ACTIVE" },
  { id: "8", name: "Direct Travel", arc: "78-9 0123 4", vol: 280000000, tier: "Tier 2", override: "3%", status: "ACTIVE" },
  { id: "9", name: "Corporate Travel Management", arc: "89-0 1234 5", vol: 920000000, tier: "Tier 1", override: "4.5%", status: "ACTIVE" },
  { id: "10", name: "Omega World Travel", arc: "90-1 2345 6", vol: 45000000, tier: "Tier 3", override: "1.5%", status: "ACTIVE" },
  { id: "11", name: "Global Travel Agency", arc: "01-2 3456 7", vol: 12000000, tier: "Tier 3", override: "1%", status: "SUSPENDED" },
]

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Travel Agents</h1>
          <p className="text-muted-foreground mt-1">Manage accredited ARC/BSP agencies and configure commission tiers.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Agency
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b space-y-4 pb-4 bg-muted/20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search ARC Number or Agency..." className="pl-8 bg-background" />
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
                <TableHead>Agency Name</TableHead>
                <TableHead>ARC / IATA Number</TableHead>
                <TableHead>Annual Volume</TableHead>
                <TableHead>Commission Tier</TableHead>
                <TableHead>Override Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAgents.map((agent) => (
                <TableRow key={agent.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <TableCell className="font-semibold">{agent.name}</TableCell>
                  <TableCell className="font-mono text-muted-foreground text-sm">{agent.arc}</TableCell>
                  <TableCell className="font-medium">
                    ${(agent.vol / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell>
                    {agent.tier === "Tier 1" ? (
                      <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 hover:bg-amber-100">{agent.tier}</Badge>
                    ) : agent.tier === "Tier 2" ? (
                      <Badge variant="secondary">{agent.tier}</Badge>
                    ) : (
                      <Badge variant="outline">{agent.tier}</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-emerald-600 dark:text-emerald-400 font-bold">{agent.override}</TableCell>
                  <TableCell>
                    {agent.status === "ACTIVE" 
                       ? <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-emerald-900/50">Active</Badge>
                       : <Badge variant="destructive">Suspended</Badge>
                    }
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" className="text-primary text-xs hover:bg-primary/10">Manage</Button>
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
