import { Calendar } from "@/components/ui/calendar";
import { useState, useEffect } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";

interface Verse {
  text: string;
  surah: string;
  number: number;
}

export default function RamadanCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [verse, setVerse] = useState<Verse | null>(null);

  const fetchVerse = async () => {
    try {
      const res = await axios.get("https://api.alquran.cloud/v1/ayah/random/en.asad");
      setVerse({
        text: res.data.data.text,
        surah: res.data.data.surah.englishName,
        number: res.data.data.numberInSurah,
      });
    } catch (err) {
      console.error("Error fetching verse:", err);
    }
  };

  useEffect(() => {
    if (selectedDate) {
      fetchVerse(); 
    }
  }, [selectedDate]);

  return (
    <div className="space-y-4">
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={setSelectedDate}
        className="rounded-md border"
      />

      {verse && (
        <Card className="bg-blue-700 text-white p-4">
          <p className="italic text-lg">“{verse.text}”</p>
          <p className="text-sm mt-2">
            — {verse.surah}, Ayah {verse.number}
          </p>
        </Card>
      )}
    </div>
  );
}