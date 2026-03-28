"use client"

import React from "react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Download, Repeat, TrendingUp, AlertTriangle } from "lucide-react"

export default function RevenuePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Revenue Recognition</h1>
          <p className="text-muted-foreground mt-1">GAAP & ASC 606 compliant deferred revenue workflows.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export Report
          </Button>
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Repeat className="h-4 w-4" /> Run Recognition Batch
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Air Traffic Liability</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$7.1B</div>
            <p className="text-xs text-muted-foreground">Unflown ticket value (Deferred Rev)</p>
            <Progress value={33} className="mt-3 bg-amber-100 dark:bg-amber-900" indicatorClassName="bg-amber-500" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recognized passenger Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$14.2B</div>
            <p className="text-xs text-muted-foreground">Flown tickets (QTD)</p>
            <Progress value={66} className="mt-3 bg-emerald-100 dark:bg-emerald-900" indicatorClassName="bg-emerald-500" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Breakage</CardTitle>
            <Repeat className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$120M</div>
            <p className="text-xs text-muted-foreground">Recognized from unused tickets</p>
            <Progress value={1} className="mt-3 bg-blue-100 dark:bg-blue-900" indicatorClassName="bg-blue-500" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recognition Rules Engine (ASC 606)</CardTitle>
          <CardDescription>Rules defining how deferred revenue is converted to realized revenue.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Rule Name</TableHead>
                <TableHead>Trigger</TableHead>
                <TableHead>Debit (Deferred)</TableHead>
                <TableHead>Credit (Realized)</TableHead>
                <TableHead>Last Run</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Passenger Flight Completion</TableCell>
                <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium">FLIGHT_DATE</TableCell>
                <TableCell className="font-mono text-xs">2100 - Air Traffic Liab</TableCell>
                <TableCell className="font-mono text-xs">4010 - Pax Rev Domestic</TableCell>
                <TableCell className="text-muted-foreground text-sm">Today, 04:00 AM</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Loyalty Point Redemption</TableCell>
                <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium">SERVICE_DATE</TableCell>
                <TableCell className="font-mono text-xs">2110 - Loyalty Def Rev</TableCell>
                <TableCell className="font-mono text-xs">4040 - Loyalty Rev</TableCell>
                <TableCell className="text-muted-foreground text-sm">Today, 04:05 AM</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Expired Unused Tickets</TableCell>
                <TableCell className="text-blue-600 dark:text-blue-400 font-medium">PATTERN_BASED</TableCell>
                <TableCell className="font-mono text-xs">2100 - Air Traffic Liab</TableCell>
                <TableCell className="font-mono text-xs">4080 - Breakage Rev</TableCell>
                <TableCell className="text-muted-foreground text-sm">Mar 01, 2025</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
