import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, FileText, Ticket } from "lucide-react"

export default function AgentDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Agent Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Balance</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8,905.00</div>
            <p className="text-xs text-muted-foreground">Next invoice due Mar 29</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unpaid Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Review in Invoices tab</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Commissions Earned MTD</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$558.60</div>
            <p className="text-xs text-muted-foreground">Tier 1 Override (6%)</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Unpaid Bookings</CardTitle>
        </CardHeader>
        <CardContent>
           <p className="text-sm text-muted-foreground pb-4">These flights have not been settled yet.</p>
           <div className="space-y-4">
              {[
                { ticket: "006-2481359701", route: "JFK-LHR", amount: "$2,845", comm: "$170.70" },
                { ticket: "006-2481359702", route: "LAX-NRT", amount: "$3,210", comm: "$192.60" },
                { ticket: "006-2481359703", route: "ORD-CDG", amount: "$1,895", comm: "$113.70" },
              ].map((b, i) => (
                <div key={i} className="flex justify-between border-t pt-4 text-sm font-medium">
                  <div>
                    <span className="block">{b.ticket}</span>
                    <span className="text-muted-foreground text-xs">{b.route}</span>
                  </div>
                  <div className="text-right">
                    <span className="block">{b.amount}</span>
                    <span className="text-muted-foreground text-xs">+ {b.comm} comm</span>
                  </div>
                </div>
              ))}
           </div>
        </CardContent>
      </Card>
    </div>
  )
}
