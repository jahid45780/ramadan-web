import ThemeToggle from "@/ThemeToggle/ThemeToggle";
import CountdownTimer from "@/components/CountdownTimer";
import PrayerTimes from "@/components/PrayerTimes";
import RamadanCalendar from "@/components/RamadanCalendar";

import { useGeolocation } from "@/hooks/useGeolocation";
import { useEffect, useState } from "react";
import axios from "axios";
import QuranReader from "@/components/QuranVerse";

export default function Home() {
  const { location } = useGeolocation();
  const [timings, setTimings] = useState<{ Fajr: string; Maghrib: string } | null>(null);

  useEffect(() => {
    if (!location) return;

    axios
      .get(
        `https://api.aladhan.com/v1/timingsByCity?city=${location.city}&country=${location.country}&method=1`
      )
      .then((res) => setTimings(res.data.data.timings));
  }, [location]);

  return (
    <div className="min-h-screen p-6 space-y-6 dark:bg-black dark:text-white">
      <ThemeToggle />
      {timings && <CountdownTimer timings={timings} />}
      <PrayerTimes timings={timings} />
      <RamadanCalendar />
      <h2 className="text-2xl font-bold mt-6">📖 Read Full Quran</h2>
      <QuranReader />
    </div>
  );
}