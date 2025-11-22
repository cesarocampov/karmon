import { MapPin } from "lucide-react";

type PropertyLocationInfoProps = {
  location?: {
    city?: string | null;
    region?: string | null;
    address?: string | null;
    postalCode?: string | null;
  } | null;
};

export function PropertyLocationInfo({ location }: PropertyLocationInfoProps) {
  if (!location) {
    return null;
  }

  const { city, region, address, postalCode } = location;
  const hasLocationInfo = city || region || address || postalCode;

  if (!hasLocationInfo) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="font-black text-2xl md:text-4xl">Location</h2>
      <div className="bg-accent border-b-4 border-black p-6 md:p-8">
        <div className="flex items-start gap-3">
          <MapPin className="mt-1 size-6 shrink-0 text-black" />
          <div className="space-y-2">
            {address && <p className="font-black text-black text-lg">{address}</p>}
            <p className="text-black/70 text-base">
              {[city, region, postalCode].filter(Boolean).join(", ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

