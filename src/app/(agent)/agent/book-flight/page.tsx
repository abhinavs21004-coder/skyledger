"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Plane, Search, Users, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { fetchFlightsAction } from "./actions";

// Template for generating flight results dynamically
const generateMockFlights = (from: string, to: string) => [
  { id: `FL-${Math.floor(Math.random() * 900) + 100}`, airline: "Delta Air Lines", departure: "08:00 AM", arrival: "11:30 AM", duration: "3h 30m", from: from.toUpperCase(), to: to.toUpperCase(), price: 250.00, seats: 12 },
  { id: `FL-${Math.floor(Math.random() * 900) + 100}`, airline: "American Airlines", departure: "09:15 AM", arrival: "12:50 PM", duration: "3h 35m", from: from.toUpperCase(), to: to.toUpperCase(), price: 215.50, seats: 4 },
  { id: `FL-${Math.floor(Math.random() * 900) + 100}`, airline: "United Airlines", departure: "01:00 PM", arrival: "04:35 PM", duration: "3h 35m", from: from.toUpperCase(), to: to.toUpperCase(), price: 185.00, seats: 22 },
  { id: `FL-${Math.floor(Math.random() * 900) + 100}`, airline: "JetBlue", departure: "03:45 PM", arrival: "07:15 PM", duration: "3h 30m", from: from.toUpperCase(), to: to.toUpperCase(), price: 295.00, seats: 2 },
];

export default function BookFlightPage() {
  const router = useRouter();
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [bookedFlight, setBookedFlight] = useState<string | null>(null);
  const [flights, setFlights] = useState<ReturnType<typeof generateMockFlights>>([]);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSearching(true);
    
    const formData = new FormData(e.currentTarget);
    const origin = (formData.get("origin") as string) || "JFK";
    const destination = (formData.get("destination") as string) || "MIA";

    try {
      const response = await fetchFlightsAction(origin, destination);
      
      let mappedFlights: ReturnType<typeof generateMockFlights> = [];

      if (!response.error && response.data && response.data.length > 0) {
        // Map real aviation stack data to our UI format (take up to 5)
        mappedFlights = response.data.slice(0, 5).map((flight: any) => {
          const depDate = new Date(flight.departure.scheduled);
          const arrDate = new Date(flight.arrival.scheduled);
          
          const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          const diffMs = arrDate.getTime() - depDate.getTime();
          const hours = Math.floor(diffMs / (1000 * 60 * 60));
          const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
          const durationStr = `${hours}h ${mins}m`;

          return {
            id: flight.flight.iata || `FL-${Math.floor(Math.random() * 900) + 100}`,
            airline: flight.airline.name || "Unknown Airline",
            departure: formatTime(depDate),
            arrival: formatTime(arrDate),
            duration: isNaN(hours) ? "Unknown" : durationStr,
            from: flight.departure.iata || origin.substring(0, 3).toUpperCase(),
            to: flight.arrival.iata || destination.substring(0, 3).toUpperCase(),
            price: Math.floor(Math.random() * 500) + 150, // Mock price
            seats: Math.floor(Math.random() * 30) + 1, // Mock seats
          };
        });
      } else {
        // Fallback to mock generated flights if no exact physical flight found today
        mappedFlights = generateMockFlights(origin, destination);
      }
      
      setFlights(mappedFlights);
      
    } catch (e) {
      console.error(e);
      setFlights(generateMockFlights(origin, destination));
    } finally {
      setIsSearching(false);
      setShowResults(true);
    }
  };

  const handleBook = (flightId: string) => {
    setBookedFlight(flightId);
    // Redirect to the payments page after a short visual delay
    setTimeout(() => {
      router.push("/agent/payments");
    }, 800);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Book a Flight</h1>
        <p className="text-muted-foreground mt-1">Search and book flights for your clients with competitive agency rates.</p>
      </div>

      {/* Search Form */}
      <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-primary" />
            Flight Search
          </CardTitle>
          <CardDescription>Enter route and passenger details to find available flights.</CardDescription>
        </CardHeader>
        <CardContent>
          <datalist id="popular-cities">
            <option value="JFK - New York" />
            <option value="LHR - London" />
            <option value="CDG - Paris" />
            <option value="DXB - Dubai" />
            <option value="HND - Tokyo" />
            <option value="SIN - Singapore" />
            <option value="LAX - Los Angeles" />
            <option value="FRA - Frankfurt" />
            <option value="SYD - Sydney" />
            <option value="AMS - Amsterdam" />
          </datalist>

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="origin" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  Origin
                </Label>
                <Input id="origin" name="origin" list="popular-cities" placeholder="e.g. JFK or New York" defaultValue="JFK - New York" required className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  Destination
                </Label>
                <Input id="destination" name="destination" list="popular-cities" placeholder="e.g. LHR or London" defaultValue="LHR - London" required className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Departure Date
                </Label>
                <Input type="date" id="date" name="date" required className="bg-background/50" defaultValue="2026-01-01" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passengers" className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  Passengers
                </Label>
                <Input type="number" id="passengers" name="passengers" min="1" max="9" defaultValue="1" required className="bg-background/50" />
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" size="lg" disabled={isSearching} className="w-full md:w-auto relative overflow-hidden group">
                <span className={`flex items-center gap-2 transition-all ${isSearching ? 'opacity-0' : 'opacity-100'}`}>
                  <Search className="w-4 h-4" /> Search Flights
                </span>
                {isSearching && (
                  <div className="absolute inset-0 flex items-center justify-center bg-primary">
                    <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results Section */}
      {showResults && (
        <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            Available Flights <Badge variant="secondary">{flights.length} results</Badge>
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {flights.map((flight) => (
              <Card key={flight.id} className={`transition-all duration-300 hover:shadow-md border-l-4 ${flight.seats < 5 ? 'border-l-amber-500' : 'border-l-primary'}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    
                    {/* Airline & Route Info */}
                    <div className="flex-1">
                      <div className="font-semibold text-lg text-primary mb-2">{flight.airline}</div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{flight.departure}</div>
                          <div className="text-sm font-medium text-muted-foreground">{flight.from}</div>
                        </div>
                        
                        <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
                          <div className="text-xs text-muted-foreground mb-1">{flight.duration}</div>
                          <div className="w-full h-[2px] bg-border relative">
                            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-background px-2">
                              <Plane className="w-4 h-4 text-muted-foreground rotate-90" />
                            </div>
                          </div>
                          <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">Direct</div>
                        </div>

                        <div className="text-center">
                          <div className="text-2xl font-bold">{flight.arrival}</div>
                          <div className="text-sm font-medium text-muted-foreground">{flight.to}</div>
                        </div>
                      </div>
                    </div>

                    {/* Price and Action */}
                    <div className="flex flex-col md:items-end justify-center min-w-[150px] space-y-3 pl-0 md:pl-6 border-t md:border-t-0 md:border-l pt-4 md:pt-0">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Price per traveler</div>
                        <div className="text-3xl font-bold tracking-tight">${flight.price.toFixed(2)}</div>
                        {flight.seats < 5 && (
                          <div className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1">
                            Only {flight.seats} seats left!
                          </div>
                        )}
                      </div>
                      
                      {bookedFlight === flight.id ? (
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" disabled>
                          <CheckCircle2 className="w-4 h-4 mr-2" /> Booked!
                        </Button>
                      ) : (
                        <Button 
                          className="w-full" 
                          onClick={() => handleBook(flight.id)}
                          disabled={bookedFlight !== null}
                        >
                          Book Now
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
