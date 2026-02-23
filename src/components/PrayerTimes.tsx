import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import axios from "axios";
import { useGeolocation } from "@/hooks/useGeolocation";

// Full timings interface (can add more if needed)
interface Timings {
  Fajr: string;
  Dhuhr?: string;
  Asr?: string;
  Maghrib: string;
  Isha?: string;
}

export default function PrayerTimes() {
  const { location, error } = useGeolocation();
  const [timings, setTimings] = useState<Timings | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!location) return;

    const fetchTimings = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `https://api.aladhan.com/v1/timingsByCity?city=${location.city}&country=${location.country}&method=1`
        );
        setTimings(res.data.data.timings);
      } catch (err) {
        console.error("Error fetching prayer times:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTimings();
  }, [location]);

  if (error) {
    return <p className="text-red-500 text-center mt-4">{error}</p>;
  }

  if (loading || !timings) {
    return <p className="text-center mt-4 text-gray-200">Detecting your location...</p>;
  }

  return (
    <Card className="bg-gradient-to-br from-green-800 via-emerald-900 to-black text-white rounded-3xl shadow-2xl max-w-md mx-auto p-1 overflow-hidden">
      <CardContent className="flex flex-col space-y-6 items-center justify-center p-6">
        
        {/* Location */}
        <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-wide">
          📍 {location?.city}, {location?.country}
        </h2>

        {/* Sehri / Iftar Times */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
          
          {/* Sehri */}
          <div className="bg-yellow-400 bg-opacity-20 p-4 rounded-2xl shadow-lg flex flex-col items-center justify-center hover:bg-yellow-500 hover:bg-opacity-30 transition">
            <span className="text-2xl sm:text-3xl font-bold">🌅</span>
            <p className="mt-2 text-lg sm:text-xl font-semibold">Sehri (Fajr)</p>
            <p className="mt-1 text-sm sm:text-base">{timings.Fajr}</p>
          </div>

          {/* Iftar */}
          <div className="bg-yellow-400 bg-opacity-20 p-4 rounded-2xl shadow-lg flex flex-col items-center justify-center hover:bg-yellow-500 hover:bg-opacity-30 transition">
            <span className="text-2xl sm:text-3xl font-bold">🌇</span>
            <p className="mt-2 text-lg sm:text-xl font-semibold">Iftar (Maghrib)</p>
            <p className="mt-1 text-sm sm:text-base">{timings.Maghrib}</p>
          </div>

        </div>

        {/* Optional Footer */}
        <p className="mt-4 text-sm sm:text-base text-gray-300 text-center">
          May Allah accept your fasts and prayers! 🌙✨
        </p>
      </CardContent>
    </Card>
  );
}