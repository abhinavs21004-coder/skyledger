"use server"

export async function fetchFlightsAction(origin: string, destination: string) {
  // Extract just the 3-letter IATA code if it matches the "JFK - New York" format
  const dep_iata = origin.substring(0, 3).toUpperCase();
  const arr_iata = destination.substring(0, 3).toUpperCase();

  try {
    const res = await fetch(`http://api.aviationstack.com/v1/flights?access_key=5ea7b03da04746c9e219449f16777be5&dep_iata=${dep_iata}&arr_iata=${arr_iata}`, {
       // cache: 'no-store' can be used if we always want live
       next: { revalidate: 60 } // cache for 60 seconds
    });
    
    if (!res.ok) {
      throw new Error(`API returned ${res.status}`);
    }
    
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Aviationstack API fetch error:", error);
    return { error: true, data: [] };
  }
}
