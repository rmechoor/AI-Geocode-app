import React, { useState } from "react";
import { AddressUploader } from "./components/AddressUploader";
import { GeocodeTable } from "./components/GeocodeTable";
import { geocodeAddress } from "./api/geocode";

export default function App() {
  const [addresses, setAddresses] = useState<string[]>([]);
  const [geocoded, setGeocoded] = useState<
    { address: string; lat: number; lng: number }[]
  >([]);
  const [loading, setLoading] = useState(false);

  async function processAddresses(addrList: string[]) {
    setLoading(true);
    const results = [];
    for (const address of addrList) {
      const geo = await geocodeAddress(address);
      if (geo) results.push({ address, lat: geo.lat, lng: geo.lng });
      else results.push({ address, lat: NaN, lng: NaN });
    }
    setGeocoded(results);
    setLoading(false);
  }

  return (
    <div>
      <h1>CSV to Geocode App</h1>
      <AddressUploader
        onAddressesParsed={(list) => {
          setAddresses(list);
          processAddresses(list);
        }}
      />
      {loading && <p>Geocoding addresses...</p>}
      {geocoded.length > 0 && <GeocodeTable data={geocoded} />}
    </div>
  );
}