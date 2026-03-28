"use client"

import React from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Filter, Download } from "lucide-react"

// Mock Chart of Accounts matching the real Airline structure from the implementation plan
const mockAccounts = [
  { id: "1", num: "1010", name: "Cash and Cash Equivalents", type: "ASSET", balance: 4891000000 },
  { id: "2", num: "1110", name: "Accounts Receivable - ARC Settlement", type: "ASSET", balance: 3214000000 },
  { id: "3", num: "1400", name: "Aircraft & Flight Equipment (Net)", type: "ASSET", balance: 28412000000 },
  { id: "4", num: "2100", name: "Air Traffic Liability (Deferred Revenue)", type: "LIABILITY", balance: 7100000000 },
  { id: "5", num: "2110", name: "Loyalty Program Deferred Revenue", type: "LIABILITY", balance: 5800000000 },
  { id: "6", num: "2120", name: "Travel Agent Commission Payable", type: "LIABILITY", balance: 142000000 },
  { id: "7", num: "4010", name: "Passenger Revenue - Domestic", type: "REVENUE", balance: 11824000000 },
  { id: "8", num: "4040", name: "Loyalty Program Revenue", type: "REVENUE", balance: 1642000000 },
  { id: "9", num: "5010", name: "Aircraft Fuel & Oil", type: "EXPENSE", balance: 2689000000 },
  { id: "10", num: "5110", name: "Travel Agent Commissions Expense", type: "EXPENSE", balance: 486000000 },
]

export default function GlAccountsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Chart of Accounts</h1>
          <p className="text-muted-foreground mt-1">Manage the Airline-specific General Ledger accounts.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> New Account
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b space-y-4 pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search account number or name..." className="pl-8 bg-background" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[100px]">Account</TableHead>
                <TableHead>Account Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Current Balance</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAccounts.map((account) => {
                let TypeBadge;
                switch(account.type) {
                  case "ASSET": TypeBadge = <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50 dark:bg-blue-900/10 hover:bg-transparent">Asset</Badge>; break;
                  case "LIABILITY": TypeBadge = <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50 dark:bg-red-900/10 hover:bg-transparent">Liability</Badge>; break;
                  case "REVENUE": TypeBadge = <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10 hover:bg-transparent">Revenue</Badge>; break;
                  case "EXPENSE": TypeBadge = <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50 dark:bg-orange-900/10 hover:bg-transparent">Expense</Badge>; break;
                  default: TypeBadge = <Badge variant="outline">{account.type}</Badge>;
                }

                return (
                  <TableRow key={account.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <TableCell className="font-mono text-muted-foreground">{account.num}</TableCell>
                    <TableCell className="font-medium text-foreground">{account.name}</TableCell>
                    <TableCell>{TypeBadge}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${account.balance.toLocaleString('en-US')}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
