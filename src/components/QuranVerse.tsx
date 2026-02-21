import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import axios from "axios";

interface Surah {
  number: number;
  name: string;
  englishName: string;
  ayahs: number;
}

interface Ayah {
  number: number;
  text: string;
}

export default function QuranReader() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  
  // Pagination
  const [surahPage, setSurahPage] = useState(1);
  const surahsPerPage = 10;
  const [ayahPage, setAyahPage] = useState(1);
  const ayahsPerPage = 10;

  // Fetch all Surahs
  useEffect(() => {
    axios.get("https://api.alquran.cloud/v1/surah").then((res) => {
      setSurahs(res.data.data);
    });
  }, []);

  // Fetch Ayahs when a Surah is selected
  const fetchAyahs = (surahNumber: number) => {
    axios.get(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.asad`).then((res) => {
      setAyahs(res.data.data.ayahs);
      setAyahPage(1);
    });
  };

  // Surah Pagination
  const indexOfLastSurah = surahPage * surahsPerPage;
  const indexOfFirstSurah = indexOfLastSurah - surahsPerPage;
  const currentSurahs = surahs.slice(indexOfFirstSurah, indexOfLastSurah);
  const totalSurahPages = Math.ceil(surahs.length / surahsPerPage);

  // Ayah Pagination
  const indexOfLastAyah = ayahPage * ayahsPerPage;
  const indexOfFirstAyah = indexOfLastAyah - ayahsPerPage;
  const currentAyahs = ayahs.slice(indexOfFirstAyah, indexOfLastAyah);
  const totalAyahPages = Math.ceil(ayahs.length / ayahsPerPage);

  return (
    <div className="space-y-6">
      {!selectedSurah ? (
        <>
          <div className="grid grid-cols-3 gap-4">
            {currentSurahs.map((surah) => (
              <Card
                key={surah.number}
                className="cursor-pointer p-4 hover:bg-green-700 transition"
                onClick={() => {
                  setSelectedSurah(surah);
                  fetchAyahs(surah.number);
                }}
              >
                <h3 className="font-bold">{surah.englishName}</h3>
                <p className="text-sm text-gray-200">
                  {surah.name} - {surah.ayahs} Ayahs
                </p>
              </Card>
            ))}
          </div>

          {/* Surah Pagination */}
          <div className="flex justify-center gap-2 mt-4">
            <button
              className="px-3 py-1 bg-gray-600 rounded disabled:opacity-50"
              disabled={surahPage === 1}
              onClick={() => setSurahPage(surahPage - 1)}
            >
              Prev
            </button>
            <span className="px-3 py-1 bg-gray-700 rounded text-white">
              {surahPage} / {totalSurahPages}
            </span>
            <button
              className="px-3 py-1 bg-gray-600 rounded disabled:opacity-50"
              disabled={surahPage === totalSurahPages}
              onClick={() => setSurahPage(surahPage + 1)}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <>
          <button
            className="mb-4 px-4 py-2 bg-yellow-500 rounded"
            onClick={() => setSelectedSurah(null)}
          >
            ← Back to Surah List
          </button>

          {currentAyahs.map((ayah) => (
            <Card key={ayah.number} className="p-4 bg-gray-800 text-white">
              {ayah.number}. {ayah.text}
            </Card>
          ))}

          {/* Ayah Pagination */}
          <div className="flex justify-center gap-2 mt-4">
            <button
              className="px-3 py-1 bg-gray-600 rounded disabled:opacity-50"
              disabled={ayahPage === 1}
              onClick={() => setAyahPage(ayahPage - 1)}
            >
              Prev
            </button>
            <span className="px-3 py-1 bg-gray-700 rounded text-white">
              {ayahPage} / {totalAyahPages}
            </span>
            <button
              className="px-3 py-1 bg-gray-600 rounded disabled:opacity-50"
              disabled={ayahPage === totalAyahPages}
              onClick={() => setAyahPage(ayahPage + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}