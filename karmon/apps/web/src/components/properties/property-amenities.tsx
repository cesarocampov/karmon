type PropertyAmenitiesProps = {
  amenities?: string[] | null;
};

export function PropertyAmenities({ amenities }: PropertyAmenitiesProps) {
  if (!amenities || amenities.length === 0) {
    return null;
  }

  const amenityLabels = {
    pool: "Swimming Pool",
    garden: "Garden",
    parking: "Garage/Parking",
    terrace: "Terrace",
    balcony: "Balcony",
    seaview: "Sea View",
    mountainview: "Mountain View",
    aircon: "Air Conditioning",
    heating: "Central Heating",
    fireplace: "Fireplace",
    elevator: "Elevator",
    security: "Security System",
    furnished: "Furnished",
    storage: "Storage Room",
    gym: "Gym",
    beachaccess: "Beach Access",
  };

  return (
    <div className="space-y-6">
      <h2 className="font-black text-2xl md:text-4xl">Amenities</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {amenities.map((amenity) => (
          <div
            className="flex items-center gap-3 bg-accent border-b-4 border-black p-4"
            key={amenity}
          >
            <div className="size-3 shrink-0 bg-black" />
            <span className="font-medium text-black text-sm">
              {amenityLabels[amenity as keyof typeof amenityLabels] || amenity}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

