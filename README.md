# AI-Geocode-app

Convert a CSV of addresses into their geocode (latitude, longitude) using OpenStreetMap. Output is a downloadable CSV file.

## Features

- Upload a CSV file containing addresses.
- Geocode each address using Nominatim (OpenStreetMap).
- Download results as a CSV file.
- Simple UI for batch processing.

## Usage

1. Start the app (`npm install && npm start`).
2. Upload your CSV file (one address per line or per cell).
3. Wait for geocoding to complete.
4. Download the resulting CSV.

## API Reference

### `geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null>`

Geocodes an address via Nominatim.

**Example:**
```typescript
const geo = await geocodeAddress("1600 Amphitheatre Parkway, Mountain View, CA");
console.log(geo); // { lat: ..., lng: ... }
```

### `parseAddresses(csvString: string): string[]`

Parses raw CSV into an array of string addresses.

**Example:**
```typescript
const addresses = parseAddresses("address1\naddress2");
console.log(addresses); // ["address1", "address2"]
```

### `generateGeocodeCSV(data: { address: string, lat: number, lng: number }[]): string`

Generates a CSV string from address-geocode pairs.

**Example:**
```typescript
const csv = generateGeocodeCSV([{ address: "a", lat: 1, lng: 2 }]);
```

## Components

### `<AddressUploader onAddressesParsed={fn} />`

Props:
- `onAddressesParsed: (addresses: string[]) => void` — callback with parsed addresses.

### `<GeocodeTable data={geocodedAddresses} />`

Props:
- `data: { address: string; lat: number; lng: number }[]` — array of geocoded results.

## Optimizations

- Processes CSV input efficiently.
- Uses async/await for network requests.
- Minimal bundle: only essential libraries.
- Shows loading states for user feedback.

## Example Flow

1. Upload CSV file containing:
   ```
   221B Baker Street, London
   1600 Pennsylvania Ave NW, Washington, DC
   ```
2. App displays table with geocoded results.
3. Click "Download CSV" to save output.

---

## License

MIT