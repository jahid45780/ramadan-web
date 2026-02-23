import { useEffect, useState } from "react";

interface LocationData {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export function useGeolocation() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();

          setLocation({
            latitude,
            longitude,
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "Unknown",
            country: data.address.country || "Unknown",
          });
        } catch {
          setError("Failed to detect city");
        }
      },
      () => {
        setError("Permission denied plz on your location");
      }
    );
  }, []);

  return { location, error };
}