"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PlaneTakeoff, ShieldAlert, Users, LogIn, Loader2, ArrowLeft } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Link from "next/link";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("role") === "agent" ? "agent" : "admin";

  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent, role: "admin" | "agent") => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication delay
    setTimeout(() => {
      setIsLoading(false);
      if (role === "admin") {
        router.push("/dashboard");
      } else {
        router.push("/agent/dashboard");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 dark:opacity-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600 blur-3xl" />
      </div>

      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mix-blend-difference">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="flex flex-col items-center mb-8">
        <div className="bg-primary/10 p-3 rounded-2xl mb-4">
          <PlaneTakeoff className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome to SkyLedger</h1>
        <p className="text-muted-foreground mt-2">Sign in to your portal below</p>
      </div>

      <Card className="w-full max-w-md shadow-2xl border-primary/10 bg-card/80 backdrop-blur-xl">
        <Tabs defaultValue={defaultTab} className="w-full">
          <CardHeader className="p-0">
            <TabsList className="w-full rounded-none rounded-t-lg bg-transparent border-b p-0 h-14">
              <TabsTrigger 
                value="admin" 
                className="flex-1 h-full rounded-none data-[state=active]:bg-primary/5 data-[state=active]:border-b-2 data-[state=active]:border-primary transition-all"
              >
                <ShieldAlert className="w-4 h-4 mr-2" /> Admin
              </TabsTrigger>
              <TabsTrigger 
                value="agent" 
                className="flex-1 h-full rounded-none data-[state=active]:bg-primary/5 data-[state=active]:border-b-2 data-[state=active]:border-primary transition-all"
              >
                <Users className="w-4 h-4 mr-2" /> Travel Agent
              </TabsTrigger>
            </TabsList>
          </CardHeader>

          <CardContent className="pt-6">
            <TabsContent value="admin" className="m-0 space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="text-center mb-6">
                <CardTitle className="text-xl">Airline Administration</CardTitle>
                <CardDescription>Secure access for financial analysts</CardDescription>
              </div>
              <form onSubmit={(e) => handleLogin(e, "admin")} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Corporate Email</Label>
                  <Input id="admin-email" type="email" placeholder="name@airlines.com" defaultValue="admin@skyledger.com" required className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="admin-password">Password</Label>
                    <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                  </div>
                  <Input id="admin-password" type="password" required defaultValue="password123" className="bg-background/50" />
                </div>
                <Button type="submit" className="w-full mt-2" disabled={isLoading}>
                  {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <LogIn className="w-4 h-4 mr-2" />}
                  {isLoading ? "Authenticating..." : "Sign In to Admin Portal"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="agent" className="m-0 space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="text-center mb-6">
                <CardTitle className="text-xl">Travel Agent Portal</CardTitle>
                <CardDescription>Manage ARC ticketing & commissions</CardDescription>
              </div>
              <form onSubmit={(e) => handleLogin(e, "agent")} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="agent-arc">ARC / IATA Number</Label>
                  <Input id="agent-arc" placeholder="e.g. 05-1 2345 6" defaultValue="12-3 4567 8" required className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="agent-password">Password</Label>
                    <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                  </div>
                  <Input id="agent-password" type="password" required defaultValue="agency123" className="bg-background/50" />
                </div>
                <Button type="submit" variant="default" className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700" disabled={isLoading}>
                  {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <LogIn className="w-4 h-4 mr-2" />}
                  {isLoading ? "Authenticating..." : "Sign In to Agent Portal"}
                </Button>
              </form>
            </TabsContent>
          </CardContent>

          <CardFooter className="flex flex-col items-center justify-center border-t p-4 bg-muted/20">
            <p className="text-xs text-muted-foreground">
              By signing in, you agree to the <Link href="#" className="hover:underline text-primary/80">Terms of Service</Link> and <Link href="#" className="hover:underline text-primary/80">Privacy Policy</Link>.
            </p>
          </CardFooter>
        </Tabs>
      </Card>
      
      {/* Demo helper */}
      <div className="mt-8 text-center text-xs text-muted-foreground bg-muted/50 p-2 rounded max-w-xs">
        <strong>Demo Mode:</strong> Any credentials will work. Just click Sign In.
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
      <LoginContent />
    </Suspense>
  );
}
