/**
 * Geocodes an address using the OpenStreetMap Nominatim API.
 * @param address - The address to geocode
 * @returns Promise resolving to latitude/longitude or null if not found
 */
export async function geocodeAddress(
  address: string
): Promise<{ lat: number; lng: number } | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    address
  )}`;
  const response = await fetch(url, {
    headers: { "User-Agent": "AI-Geocode-app/1.0" },
  });
  const results = await response.json();
  if (results && results.length > 0) {
    return {
      lat: parseFloat(results[0].lat),
      lng: parseFloat(results[0].lon),
    };
  }
  return null;
}