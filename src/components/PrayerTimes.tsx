import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import axios from "axios";
import { useGeolocation } from "@/hooks/useGeolocation";

interface Timings {
  Fajr: string;
  Maghrib: string;
}

export default function PrayerTimes() {
  const { location, error } = useGeolocation();
  const [timings, setTimings] = useState<Timings | null>(null);

  useEffect(() => {
    if (!location) return;

    axios
      .get(
        `https://api.aladhan.com/v1/timingsByCity?city=${location.city}&country=${location.country}&method=1`
      )
      .then((res) => setTimings(res.data.data.timings));
  }, [location]);

  if (error)
    return <p className="text-red-500 text-center">{error}</p>;

  if (!timings)
    return <p className="text-center">Detecting your location...</p>;

  return (
    <Card className="bg-emerald-900 text-white">
      <CardContent className="p-6 space-y-2 text-center">
        <h2 className="text-xl font-bold">
          📍 {location?.city}, {location?.country}
        </h2>
        <p>🌅 Sehri (Fajr): {timings.Fajr}</p>
        <p>🌇 Iftar (Maghrib): {timings.Maghrib}</p>
      </CardContent>
    </Card>
  );
}