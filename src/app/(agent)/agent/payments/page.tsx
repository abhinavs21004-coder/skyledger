"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CreditCard, CheckCircle2, ShieldCheck, Download, CalendarClock } from "lucide-react"

export default function AgentPaymentsPage() {
  const [paymentOption, setPaymentOption] = useState<"full" | "half" | "custom" | "later">("full")
  const [customAmount, setCustomAmount] = useState("")
  
  const invoiceAmount = 9272.92
  
  const finalAmount = 
    paymentOption === "full" ? invoiceAmount :
    paymentOption === "half" ? invoiceAmount / 2 :
    paymentOption === "custom" ? parseFloat(customAmount || "0") :
    0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
        <p className="text-muted-foreground mt-1">Settle your outstanding ARC invoices securely via Credit Card or UATP.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="border-primary/50 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="text-primary w-5 h-5" /> 
              Make a Payment
            </CardTitle>
            <CardDescription>
              Paying Invoice: <span className="font-semibold text-foreground">INV-2025-003847</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted p-4 rounded-lg flex justify-between items-center border">
              <span className="text-muted-foreground font-medium">Total Amount Due:</span>
              <span className="text-3xl font-bold tracking-tighter text-foreground">${invoiceAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>

            <div className="space-y-3">
              <Label className="text-base font-semibold">Payment Amount</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div 
                  onClick={() => setPaymentOption("full")}
                  className={`border rounded-md p-3 flex flex-col items-center justify-center cursor-pointer transition-colors ${paymentOption === "full" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted/50 text-muted-foreground"}`}
                >
                  <span className="font-bold text-sm">Full</span>
                  <span className="text-xs opacity-80 mt-1">100%</span>
                </div>
                <div 
                  onClick={() => setPaymentOption("half")}
                  className={`border rounded-md p-3 flex flex-col items-center justify-center cursor-pointer transition-colors ${paymentOption === "half" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted/50 text-muted-foreground"}`}
                >
                  <span className="font-bold text-sm">Half</span>
                  <span className="text-xs opacity-80 mt-1">50%</span>
                </div>
                <div 
                  onClick={() => setPaymentOption("custom")}
                  className={`border rounded-md p-3 flex flex-col items-center justify-center cursor-pointer transition-colors ${paymentOption === "custom" ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted/50 text-muted-foreground"}`}
                >
                  <span className="font-bold text-sm">Custom</span>
                  <span className="text-xs opacity-80 mt-1">Amount</span>
                </div>
                <div 
                  onClick={() => setPaymentOption("later")}
                  className={`border rounded-md p-3 flex flex-col items-center justify-center cursor-pointer transition-colors ${paymentOption === "later" ? "border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400" : "hover:bg-muted/50 text-muted-foreground"}`}
                >
                  <span className="font-bold text-sm">Later</span>
                  <span className="text-xs opacity-80 mt-1">Defer</span>
                </div>
              </div>
              
              {paymentOption === "custom" && (
                <div className="pt-2 animate-in fade-in slide-in-from-top-2">
                  <Label htmlFor="custom-amount">Enter Custom Amount ($)</Label>
                  <div className="relative mt-1">
                    <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                    <Input 
                      id="custom-amount" 
                      type="number" 
                      className="pl-7" 
                      placeholder="0.00" 
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>

            {paymentOption !== "later" ? (
              <div className="space-y-4 pt-4 border-t animate-in fade-in">
                <div className="space-y-2">
                  <Label htmlFor="card">Card Number</Label>
                  <Input id="card" placeholder="5555 5555 5555 5555" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                    <Input id="expiry" placeholder="12/26" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvc">CVC</Label>
                    <Input id="cvc" placeholder="123" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Name on Card</Label>
                  <Input id="name" placeholder="Amex Global Business Travel" />
                </div>
              </div>
            ) : (
              <div className="pt-4 border-t animate-in fade-in">
                 <div className="bg-amber-500/10 text-amber-600 dark:text-amber-400 p-4 rounded-md flex items-start gap-3 border border-amber-500/20">
                    <CalendarClock className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Defer Payment to Next Billing Cycle</p>
                      <p className="text-xs mt-1 opacity-90">By choosing to pay later, this outstanding balance will accrue standard late fees (1.5%) if not paid by the grace period end date.</p>
                    </div>
                 </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-muted/30 border-t flex flex-col items-center gap-3 py-4">
            <Button 
              className={`w-full text-md h-12 ${paymentOption === "later" ? "bg-amber-600 hover:bg-amber-700 text-white" : ""}`}
            >
              {paymentOption === "later" ? "Confirm Deferral" : `Submit Payment $${finalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            </Button>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <ShieldCheck className={`w-4 h-4 ${paymentOption === "later" ? "text-amber-500" : "text-emerald-600"}`} />
              <span>{paymentOption === "later" ? "Terms & Conditions apply for deferred balances." : "Secure, encrypted payment powered by SkyLedger"}</span>
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Payment History</CardTitle>
            <CardDescription>Your settled payments for the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { date: "Mar 22, 2025", amount: "$11,703.00", card: "Visa ending in 4242", inv: "INV-2025-003822" },
                { date: "Mar 15, 2025", amount: "$7,708.47", card: "Visa ending in 4242", inv: "INV-2025-003791" },
                { date: "Mar 08, 2025", amount: "$14,200.00", card: "AMEX ending in 1005", inv: "INV-2025-003755" },
              ].map((payment, i) => (
                <div key={i} className="flex justify-between items-start pb-4 border-b last:border-0 last:pb-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {payment.amount}
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="font-semibold">{payment.inv}</span>
                      <span>•</span>
                      <span>{payment.date}</span>
                    </div>
                    <div className="text-xs text-muted-foreground bg-muted w-fit px-2 py-0.5 rounded-sm">
                      {payment.card}
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
