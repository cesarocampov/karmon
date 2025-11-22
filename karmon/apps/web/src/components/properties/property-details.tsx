import { Badge } from "@workspace/ui/components/badge";
import { Bath, Bed, Calendar, Home, Maximize, Ruler } from "lucide-react";

type PropertyDetailsProps = {
  price?: number | null;
  listingType?: string | null;
  status?: string | null;
  propertyType?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  squareMeters?: number | null;
  plotSize?: number | null;
  yearBuilt?: number | null;
};

export function PropertyDetails({
  price,
  listingType,
  status,
  propertyType,
  bedrooms,
  bathrooms,
  squareMeters,
  plotSize,
  yearBuilt,
}: PropertyDetailsProps) {
  const statusConfig = {
    available: { label: "Available", className: "bg-green-500" },
    underoffer: { label: "Under Offer", className: "bg-yellow-500" },
    sold: { label: "Sold", className: "bg-red-500" },
    reserved: { label: "Reserved", className: "bg-blue-500" },
  };

  const statusInfo = status
    ? statusConfig[status as keyof typeof statusConfig]
    : null;

  const typeLabels = {
    villa: "Villa",
    apartment: "Apartment",
    townhouse: "Townhouse",
    finca: "Finca",
    penthouse: "Penthouse",
    land: "Land",
    commercial: "Commercial",
  };

  const isRental = listingType === "rent";

  return (
    <div className="sticky top-4 space-y-6 bg-accent border-b-4 border-black p-6 md:p-8">
      <div>
        <div className="flex items-baseline gap-2">
          <p className="font-black text-3xl text-black md:text-4xl">
            {price ? `€${new Intl.NumberFormat("es-ES").format(price)}` : "Price on Request"}
          </p>
          {price && isRental && (
            <span className="text-base text-black/70">/month</span>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge
            className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0 bg-background text-black"
            variant="outline"
          >
            {isRental ? "For Rent" : "For Sale"}
          </Badge>
          {statusInfo && (
            <Badge
              className={`${statusInfo.className} rounded-none border-0 font-medium text-white`}
            >
              {statusInfo.label}
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-4 border-t-2 border-black pt-6">
        <h3 className="font-black text-xl text-black">Property Details</h3>
        <div className="grid grid-cols-2 gap-4">
          {propertyType && (
            <div className="flex items-start gap-3 bg-background p-3">
              <Home className="size-5 shrink-0 text-black" />
              <div>
                <p className="text-black/70 text-xs font-medium uppercase tracking-wide">Type</p>
                <p className="font-black text-black">
                  {typeLabels[propertyType as keyof typeof typeLabels] || propertyType}
                </p>
              </div>
            </div>
          )}
          {bedrooms !== null && bedrooms !== undefined && (
            <div className="flex items-start gap-3 bg-background p-3">
              <Bed className="size-5 shrink-0 text-black" />
              <div>
                <p className="text-black/70 text-xs font-medium uppercase tracking-wide">Bedrooms</p>
                <p className="font-black text-black">{bedrooms}</p>
              </div>
            </div>
          )}
          {bathrooms !== null && bathrooms !== undefined && (
            <div className="flex items-start gap-3 bg-background p-3">
              <Bath className="size-5 shrink-0 text-black" />
              <div>
                <p className="text-black/70 text-xs font-medium uppercase tracking-wide">Bathrooms</p>
                <p className="font-black text-black">{bathrooms}</p>
              </div>
            </div>
          )}
          {squareMeters && (
            <div className="flex items-start gap-3 bg-background p-3">
              <Ruler className="size-5 shrink-0 text-black" />
              <div>
                <p className="text-black/70 text-xs font-medium uppercase tracking-wide">Built Area</p>
                <p className="font-black text-black">{squareMeters}m²</p>
              </div>
            </div>
          )}
          {plotSize && (
            <div className="flex items-start gap-3 bg-background p-3">
              <Maximize className="size-5 shrink-0 text-black" />
              <div>
                <p className="text-black/70 text-xs font-medium uppercase tracking-wide">Plot Size</p>
                <p className="font-black text-black">{plotSize}m²</p>
              </div>
            </div>
          )}
          {yearBuilt && (
            <div className="flex items-start gap-3 bg-background p-3">
              <Calendar className="size-5 shrink-0 text-black" />
              <div>
                <p className="text-black/70 text-xs font-medium uppercase tracking-wide">Year Built</p>
                <p className="font-black text-black">{yearBuilt}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

