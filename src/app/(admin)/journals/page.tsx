"use client"

import React from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, RefreshCw, FileText } from "lucide-react"

const mockJournals = [
  { id: "JE-1001", date: "2025-03-01", desc: "Ticket Sale (Acme Travel)", ref: "006-123", status: "POSTED",
    lines: [
      { acct: "1110", name: "AR - ARC Settlement", debit: 470.58, credit: 0 },
      { acct: "2100", name: "Air Traffic Liability", debit: 0, credit: 427.00 },
      { acct: "2200", name: "Taxes Payable - Gov", debit: 0, credit: 43.58 },
    ]
  },
  { id: "JE-1002", date: "2025-03-01", desc: "Commission Accrual (Acme)", ref: "006-123", status: "POSTED",
    lines: [
      { acct: "5110", name: "Travel Agent Commissions", debit: 4.27, credit: 0 },
      { acct: "2120", name: "Commission Payable", debit: 0, credit: 4.27 },
    ]
  },
  { id: "JE-1003", date: "2025-03-15", desc: "Revenue Recognition - Flown", ref: "DL-1492", status: "DRAFT",
    lines: [
      { acct: "2100", name: "Air Traffic Liability", debit: 427.00, credit: 0 },
      { acct: "4010", name: "Passenger Rev - Domestic", debit: 0, credit: 427.00 },
    ]
  },
  { id: "JE-1004", date: "2025-03-18", desc: "Ticket Exchange (Fee)", ref: "006-892", status: "DRAFT",
    lines: [
      { acct: "1110", name: "AR - ARC Settlement", debit: 150.00, credit: 0 },
      { acct: "4020", name: "Ancillary Revenue - Fees", debit: 0, credit: 150.00 },
    ]
  },
  { id: "JE-1005", date: "2025-03-20", desc: "ARC Weekly Settlement Received", ref: "ACH-99231", status: "POSTED",
    lines: [
      { acct: "1010", name: "Cash - Operating Account", debit: 24500.00, credit: 0 },
      { acct: "1110", name: "AR - ARC Settlement", debit: 0, credit: 24500.00 },
    ]
  },
  { id: "JE-1006", date: "2025-03-22", desc: "Refund Issued (Unflown)", ref: "006-221", status: "POSTED",
    lines: [
      { acct: "2100", name: "Air Traffic Liability", debit: 520.00, credit: 0 },
      { acct: "1110", name: "AR - ARC Settlement", debit: 0, credit: 520.00 },
    ]
  },
]

export default function JournalsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Journal Entries</h1>
          <p className="text-muted-foreground mt-1">Review complex double-entry accounting logs for all automated financial transactions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
             Manuel Entry
          </Button>
          <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700">
            <RefreshCw className="h-4 w-4" /> Run Batch Post
          </Button>
        </div>
      </div>

      <Card>
        <Tabs defaultValue="all" className="w-full">
          <CardHeader className="border-b space-y-4 pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <TabsList>
                <TabsTrigger value="all">All Entries</TabsTrigger>
                <TabsTrigger value="draft">Draft (Needs Review)</TabsTrigger>
                <TabsTrigger value="posted">Posted</TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search JE Reference..." className="w-[200px] pl-8" />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="rounded-md overflow-x-auto p-4 space-y-8">
              {mockJournals.map(je => (
                <div key={je.id} className="border rounded-lg shadow-sm bg-card overflow-hidden">
                  {/* JE Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-muted/40 border-b gap-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary p-2 rounded-md">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{je.id}</span>
                          {je.status === "POSTED" 
                            ? <Badge variant="secondary" className="bg-emerald-100/50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Posted</Badge>
                            : <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 dark:bg-amber-900/10">Draft</Badge>
                          }
                        </div>
                        <span className="text-sm text-muted-foreground">{je.date} • Ref: {je.ref}</span>
                      </div>
                    </div>
                    <div className="text-right sm:text-left flex-1 sm:flex-none">
                      <p className="font-medium text-sm">{je.desc}</p>
                    </div>
                  </div>

                  {/* JE Lines */}
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[100px] font-medium">Account</TableHead>
                        <TableHead className="font-medium">Description</TableHead>
                        <TableHead className="text-right w-[150px] font-medium">Debit</TableHead>
                        <TableHead className="text-right w-[150px] font-medium">Credit</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {je.lines.map((line, i) => (
                        <TableRow key={i} className="hover:bg-muted/30">
                          <TableCell className="font-mono text-muted-foreground text-xs">{line.acct}</TableCell>
                          <TableCell className="text-sm font-medium">{line.name}</TableCell>
                          <TableCell className={`text-right font-mono ${line.debit > 0 ? 'text-foreground font-semibold' : 'text-muted-foreground opacity-50'}`}>
                            {line.debit > 0 ? `$${line.debit.toFixed(2)}` : '-'}
                          </TableCell>
                          <TableCell className={`text-right font-mono ${line.credit > 0 ? 'text-foreground font-semibold' : 'text-muted-foreground opacity-50'}`}>
                            {line.credit > 0 ? `$${line.credit.toFixed(2)}` : '-'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ))}
            </div>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  )
}
