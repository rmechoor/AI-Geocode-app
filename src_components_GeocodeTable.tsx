import React from "react";
import { generateGeocodeCSV } from "../utils/csv";

interface GeocodeTableProps {
  data: { address: string; lat: number; lng: number }[];
}

/**
 * Table displaying addresses and geocodes. Includes CSV download.
 */
export const GeocodeTable: React.FC<GeocodeTableProps> = ({ data }) => {
  const handleDownload = () => {
    const csv = generateGeocodeCSV(data);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "geocoded_addresses.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <button onClick={handleDownload}>Download CSV</button>
      <table>
        <thead>
          <tr>
            <th>Address</th>
            <th>Latitude</th>
            <th>Longitude</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td>{row.address}</td>
              <td>{row.lat}</td>
              <td>{row.lng}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};