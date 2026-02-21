import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import axios from "axios";

interface Ayah {
  number: number;
  text: string;
}

interface Props {
  surahNumber: number;
}

export default function SurahView({ surahNumber }: Props) {
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [page, setPage] = useState(1);
  const ayahsPerPage = 10;

  useEffect(() => {
    if (!surahNumber) return;

    axios
      .get(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.asad`)
      .then((res) => {
        setAyahs(res.data.data.ayahs);
        setPage(1); // reset page on new surah
      });
  }, [surahNumber]);

  // Pagination slice
  const indexOfLast = page * ayahsPerPage;
  const indexOfFirst = indexOfLast - ayahsPerPage;
  const currentAyahs = ayahs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(ayahs.length / ayahsPerPage);

  return (
    <div className="space-y-4">
      {currentAyahs.map((ayah) => (
        <Card key={ayah.number} className="p-4 bg-gray-800 text-white">
          {ayah.number}. {ayah.text}
        </Card>
      ))}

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