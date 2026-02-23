// components/DailyDua.tsx
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";

export default function DailyDua() {
  const [dua, setDua] = useState<string>("");

  useEffect(() => {
    // You can replace this API with any Islamic quotes or Dua API
    axios
      .get("https://api.quran.sutanlab.id/surah/1") // Example: Al-Fatiha ayah 1
      .then((res) => {
        setDua(res.data.data.ayahs[0].text.arab);
      })
      .catch(() => setDua("اللّهُمَّ اجعل هذا الشهر مباركًا"));
  }, []);

  return (
    <section className="px-6 sm:px-12 mt-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        🕋 Daily Dua & Inspiration
      </h2>

      <Card className="bg-gradient-to-r from-yellow-100/10 via-green-700/20 to-black rounded-3xl p-6 shadow-2xl max-w-3xl mx-auto">
        <CardContent className="text-center space-y-4">
          <p className="text-xl sm:text-2xl italic font-serif text-white">
            {dua}
          </p>
          <p className="text-sm sm:text-base text-gray-300">
            May Allah bless your fasts and prayers this Ramadan 🌙✨
          </p>
        </CardContent>
      </Card>
    </section>
  );
}