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
  const [timeLeft, setTimeLeft] = useState("");
  const [eventName, setEventName] = useState("");
  const [progress, setProgress] = useState(0);
  const [isFasting, setIsFasting] = useState(false);

  const calculateCountdown = () => {
    if (!timings) return;

    const now = new Date();

    const [fajrHour, fajrMin] = timings.Fajr.split(":").map(Number);
    const [maghribHour, maghribMin] = timings.Maghrib.split(":").map(Number);

    const fajrTime = new Date(now);
    fajrTime.setHours(fajrHour, fajrMin, 0, 0);

    const maghribTime = new Date(now);
    maghribTime.setHours(maghribHour, maghribMin, 0, 0);

    let targetTime: Date;
    let startTime: Date;

    if (now < fajrTime) {
      targetTime = fajrTime;
      startTime = new Date(fajrTime.getTime() - 12 * 60 * 60 * 1000);
      setEventName("Sehri Ends (Fajr)");
      setIsFasting(false);
    } else if (now >= fajrTime && now < maghribTime) {
      targetTime = maghribTime;
      startTime = fajrTime;
      setEventName("Iftar (Maghrib)");
      setIsFasting(true);
    } else {
      targetTime = new Date(fajrTime.getTime() + 24 * 60 * 60 * 1000);
      startTime = maghribTime;
      setEventName("Sehri Ends (Fajr)");
      setIsFasting(false);
    }

    const totalDuration =
      targetTime.getTime() - startTime.getTime();

    const diff = targetTime.getTime() - now.getTime();

    const hours = Math.floor(diff / 1000 / 60 / 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setTimeLeft(
      `${hours.toString().padStart(2, "0")} : ${minutes
        .toString()
        .padStart(2, "0")} : ${seconds
        .toString()
        .padStart(2, "0")}`
    );

    const progressPercent =
      ((now.getTime() - startTime.getTime()) / totalDuration) * 100;

    setProgress(Math.min(Math.max(progressPercent, 0), 100));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, [timings]);

  return (
    <Card className="p-6 rounded-2xl shadow-xl  bg-gradient-to-b from-[#0f5132] via-[#063b2a] to-black text-white text-white max-w-md mx-auto">
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-center mb-4">
        🌙 Ramadan Countdown
      </h2>

      {/* Timer */}
      <div className="text-4xl font-mono text-center tracking-widest">
        {timeLeft || "00 : 00 : 00"}
      </div>

      {/* Event Name */}
      <p className="text-center mt-2 text-lg opacity-90">
        Time remaining to <span className="font-semibold">{eventName}</span>
      </p>

      {/* Status Badge */}
      <div className="flex justify-center mt-4">
        <span
          className={`px-4 py-1 rounded-full text-sm font-semibold ${
            isFasting
              ? "bg-yellow-400 text-black"
              : "bg-white text-green-900"
          }`}
        >
          {isFasting ? "🕌 Fasting Time" : "🍽 Eating Time"}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="w-full h-3 bg-green-600 rounded-full overflow-hidden">
          <div
            className="h-3 bg-yellow-400 transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

    </Card>
  );
}