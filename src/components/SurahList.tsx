import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import axios from "axios";

interface Surah {
  number: number;
  name: string;
  englishName: string;
  ayahs: number;
}

interface Props {
  onSelect: (surahNumber: number) => void;
}

export default function SurahList({ onSelect }: Props) {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [page, setPage] = useState(1);
  const surahsPerPage = 10;

  useEffect(() => {
    axios.get("https://api.alquran.cloud/v1/surah").then((res) => {
      setSurahs(res.data.data);
    });
  }, []);

  // Pagination logic
  const indexOfLast = page * surahsPerPage;
  const indexOfFirst = indexOfLast - surahsPerPage;
  const currentSurahs = surahs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(surahs.length / surahsPerPage);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        {currentSurahs.map((surah) => (
          <Card
            key={surah.number}
            className="cursor-pointer p-4 hover:bg-green-700 transition"
            onClick={() => onSelect(surah.number)}
          >
            <h3 className="font-bold">{surah.englishName}</h3>
            <p className="text-sm text-gray-200">
              {surah.name} - {surah.ayahs} Ayahs
            </p>
          </Card>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          className="px-3 py-1 bg-gray-600 rounded disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <span className="px-3 py-1 bg-gray-700 rounded text-white">
          {page} / {totalPages}
        </span>
        <button
          className="px-3 py-1 bg-gray-600 rounded disabled:opacity-50"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}