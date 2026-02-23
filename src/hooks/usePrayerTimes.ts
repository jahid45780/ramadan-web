// hooks/usePrayerTimes.ts
import { useEffect, useState } from "react";
import axios from "axios";

interface Timings {
  Fajr: string;
  Maghrib: string;
}

interface Location {
  city: string;
  country: string;
}

export function usePrayerTimes() {
  const [timings, setTimings] = useState<Timings | null>(null);
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Reverse geocoding to get city & country
          const geoRes = await axios.get(
            `https://nominatim.openstreetmap.org/reverse`,
            {
              params: {
                lat: latitude,
                lon: longitude,
                format: "json",
              },
            }
          );

          const city = geoRes.data.address.city || geoRes.data.address.town || geoRes.data.address.village || "Unknown";
          const country = geoRes.data.address.country || "Unknown";

          setLocation({ city, country });

          // Fetch prayer timings from Aladhan
          const today = new Date();
          const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;

          const res = await axios.get(
            `https://api.aladhan.com/v1/timings/${date}`,
            {
              params: {
                latitude,
                longitude,
                method: 1, // ISNA method
              },
            }
          );

          setTimings({
            Fajr: res.data.data.timings.Fajr,
            Maghrib: res.data.data.timings.Maghrib,
          });
        } catch (err) {
          console.error(err);
          setError("Failed to fetch prayer times.");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error(err);
        setError("Location permission denied.");
        setLoading(false);
      }
    );
  }, []);

  return { timings, location, loading, error };
}