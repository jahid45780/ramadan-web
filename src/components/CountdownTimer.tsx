import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";

interface Timings {
  Fajr: string;
  Maghrib: string;
}

interface CountdownProps {
  timings: Timings;
}

export default function CountdownTimer({ timings }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<string>("");

  const calculateCountdown = () => {
    if (!timings) return;

    const now = new Date();

    // Convert Fajr and Maghrib to Date objects
    const [fajrHour, fajrMin] = timings.Fajr.split(":").map(Number);
    const [maghribHour, maghribMin] = timings.Maghrib.split(":").map(Number);

    const fajrTime = new Date(now);
    fajrTime.setHours(fajrHour, fajrMin, 0, 0);

    const maghribTime = new Date(now);
    maghribTime.setHours(maghribHour, maghribMin, 0, 0);

    let targetTime: Date;

    if (now < fajrTime) {
      targetTime = fajrTime;
    } else if (now >= fajrTime && now < maghribTime) {
      targetTime = maghribTime;
    } else {
      // After Maghrib → next day's Fajr
      targetTime = new Date(fajrTime.getTime() + 24 * 60 * 60 * 1000);
    }

    const diff = targetTime.getTime() - now.getTime();

    const hours = Math.floor(diff / 1000 / 60 / 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const nextEvent =
      now < fajrTime
        ? "Sehri (Fajr)"
        : now >= fajrTime && now < maghribTime
        ? "Iftar (Maghrib)"
        : "Sehri (Fajr)";

    setTimeLeft(`${hours}h ${minutes}m ${seconds}s to ${nextEvent}`);
  };

  useEffect(() => {
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, [timings]);

  return (
    <Card className="p-6 text-center text-2xl font-bold bg-yellow-500 dark:bg-yellow-700">
      ⏳ {timeLeft || "Loading Countdown..."}
    </Card>
  );
}