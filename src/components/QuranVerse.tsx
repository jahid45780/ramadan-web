import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import axios from "axios";

interface Surah {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
}

interface Ayah {
  number: number;
  arabic: string;
  english: string;
  bangla: string;
}

export default function QuranReader() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);

  // Pagination
  const [surahPage, setSurahPage] = useState(1);
  const [ayahPage, setAyahPage] = useState(1);

  const surahsPerPage = 9;
  const ayahsPerPage = 8;

  // Fetch Surah List
  useEffect(() => {
    const fetchSurahs = async () => {
      const res = await axios.get("https://api.alquran.cloud/v1/surah");
      setSurahs(res.data.data);
    };

    fetchSurahs();
  }, []);

  // Fetch Arabic + English + Bangla together
  const fetchAyahs = async (surahNumber: number) => {
    try {
      const res = await axios.get(
        `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,en.asad,bn.bengali`
      );

      const arabic = res.data.data[0].ayahs;
      const english = res.data.data[1].ayahs;
      const bangla = res.data.data[2].ayahs;

      const combined: Ayah[] = arabic.map(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (ayah: any, index: number) => ({
          number: ayah.numberInSurah,
          arabic: ayah.text,
          english: english[index].text,
          bangla: bangla[index].text,
        })
      );

      setAyahs(combined);
      setAyahPage(1);
    } catch (error) {
      console.error("Error fetching ayahs:", error);
    }
  };

  // Surah Pagination Logic
  const totalSurahPages = Math.ceil(surahs.length / surahsPerPage);
  const currentSurahs = surahs.slice(
    (surahPage - 1) * surahsPerPage,
    surahPage * surahsPerPage
  );

  // Ayah Pagination Logic
  const totalAyahPages = Math.ceil(ayahs.length / ayahsPerPage);
  const currentAyahs = ayahs.slice(
    (ayahPage - 1) * ayahsPerPage,
    ayahPage * ayahsPerPage
  );

  return (
    <div className="space-y-6">
      {!selectedSurah ? (
        <>
          {/* Surah Grid */}
          <div className="grid md:grid-cols-3 grid-cols-2 gap-4">
            {currentSurahs.map((surah) => (
              <Card
                key={surah.number}
                className="cursor-pointer p-4 hover:bg-green-600 hover:text-white transition"
                onClick={() => {
                  setSelectedSurah(surah);
                  fetchAyahs(surah.number);
                }}
              >
                <h3 className="font-bold text-lg">
                  {surah.number}. {surah.englishName}
                </h3>
                <p className="text-sm">
                  {surah.name} • {surah.numberOfAyahs} Ayahs
                </p>
              </Card>
            ))}
          </div>

          {/* Surah Pagination */}
          <div className="flex justify-center gap-3">
            <button
              disabled={surahPage === 1}
              onClick={() => setSurahPage(surahPage - 1)}
              className="px-4 py-1 bg-gray-600 text-white rounded disabled:opacity-40"
            >
              Prev
            </button>

            <span className="px-3 py-1 bg-gray-800 text-white rounded">
              {surahPage} / {totalSurahPages}
            </span>

            <button
              disabled={surahPage === totalSurahPages}
              onClick={() => setSurahPage(surahPage + 1)}
              className="px-4 py-1 bg-gray-600 text-white rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <>
          {/* Back Button */}
          <button
            className="px-4 py-2 bg-yellow-500 rounded text-black"
            onClick={() => setSelectedSurah(null)}
          >
            ← Back to Surah List
          </button>

          {/* Ayah Display */}
          {currentAyahs.map((ayah) => (
            <Card key={ayah.number} className="p-5 space-y-3">
              <p className="text-right text-2xl leading-loose font-semibold">
                {ayah.arabic}
              </p>
              <p className="text-gray-700">{ayah.english}</p>
              <p className="text-green-700 font-medium">{ayah.bangla}</p>
            </Card>
          ))}

          {/* Ayah Pagination */}
          <div className="flex justify-center gap-3">
            <button
              disabled={ayahPage === 1}
              onClick={() => setAyahPage(ayahPage - 1)}
              className="px-4 py-1 bg-gray-600 text-white rounded disabled:opacity-40"
            >
              Prev
            </button>

            <span className="px-3 py-1 bg-gray-800 text-white rounded">
              {ayahPage} / {totalAyahPages}
            </span>

            <button
              disabled={ayahPage === totalAyahPages}
              onClick={() => setAyahPage(ayahPage + 1)}
              className="px-4 py-1 bg-gray-600 text-white rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}


