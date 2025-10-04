import React, { useRef } from "react";

interface AddressUploaderProps {
  onAddressesParsed: (addresses: string[]) => void;
}

/**
 * File upload component for CSV address input.
 */
export const AddressUploader: React.FC<AddressUploaderProps> = ({
  onAddressesParsed,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onAddressesParsed(text.split("\n").map((line) => line.trim()).filter(Boolean));
  };

  return (
    <div>
      <input
        type="file"
        accept=".csv"
        ref={inputRef}
        onChange={handleFile}
        data-testid="csv-upload"
      />
    </div>
  );
};