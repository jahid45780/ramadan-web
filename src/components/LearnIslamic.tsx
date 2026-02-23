
import axios from "axios";
import { useEffect, useState } from "react";

interface Category {
  id: number;
  title: string;
}

interface Hadith {
  id: number;
  title: string;
  hadeeth: string;
}

export default function LearnIslamic() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [selectedHadith, setSelectedHadith] = useState<Hadith | null>(null);

  // Language state: en = English, ar = Arabic, bn = Bangla
  const [language, setLanguage] = useState<"en" | "ar" | "bn">("en");
  const [loading, setLoading] = useState(false);

  // Category Pagination
  const [categoryPage, setCategoryPage] = useState(1);
  const categoriesPerPage = 8;

  /* =============================
     LOAD CATEGORIES
  ============================== */
  useEffect(() => {
    axios
      .get(`https://hadeethenc.com/api/v1/categories/list/?language=${language}`)
      .then((res) => {
        setCategories(res.data);
        setCategoryPage(1);
      })
      .catch(console.error);
  }, [language]);

  /* =============================
     LOAD HADITHS
  ============================== */
  useEffect(() => {
    if (!selectedCategory) return;
    setLoading(true);

    axios
      .get(
        `https://hadeethenc.com/api/v1/hadeeths/list/?language=${language}&category_id=${selectedCategory.id}`
      )
      .then((res) => setHadiths(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory, language]);

  /* =============================
     CATEGORY PAGINATION LOGIC
  ============================== */
  const totalCategoryPages = Math.ceil(categories.length / categoriesPerPage);
  const startIndex = (categoryPage - 1) * categoriesPerPage;
  const currentCategories = categories.slice(startIndex, startIndex + categoriesPerPage);

  const renderPagination = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, categoryPage - 2);
    let end = Math.min(totalCategoryPages, categoryPage + 2);

    if (categoryPage <= 3) end = Math.min(totalCategoryPages, maxVisible);
    if (categoryPage >= totalCategoryPages - 2) start = Math.max(1, totalCategoryPages - maxVisible + 1);

    if (start > 1) {
      pages.push(
        <button key={1} onClick={() => setCategoryPage(1)} className="page-btn">
          1
        </button>
      );
      if (start > 2) pages.push(<span key="start-ellipsis">...</span>);
    }

    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setCategoryPage(i)}
          className={`page-btn ${categoryPage === i ? "active-page" : ""}`}
        >
          {i}
        </button>
      );
    }

    if (end < totalCategoryPages) {
      if (end < totalCategoryPages - 1) pages.push(<span key="end-ellipsis">...</span>);
      pages.push(
        <button key={totalCategoryPages} onClick={() => setCategoryPage(totalCategoryPages)} className="page-btn">
          {totalCategoryPages}
        </button>
      );
    }

    return pages;
  };

  /* =============================
     OPEN SINGLE HADITH
  ============================== */
  const openHadith = (id: number) => {
    axios
      .get(`https://hadeethenc.com/api/v1/hadeeths/one/?language=${language}&id=${id}`)
      .then((res) => setSelectedHadith(res.data))
      .catch(console.error);
  };

  /* =============================
     LANGUAGE TOGGLE FUNCTION
  ============================== */
  const toggleLanguage = () => {
    let newLang: "en" | "ar" | "bn" = "en";
    if (language === "en") newLang = "ar";
    else if (language === "ar") newLang = "bn";
    else if (language === "bn") newLang = "en";

    setLanguage(newLang);
    setSelectedCategory(null);
    setSelectedHadith(null);
  };

  /* =============================
     RENDER
  ============================== */
  return (
    <section className="bg-gradient-to-b from-[#0f5132] via-[#063b2a] to-black text-white py-16 px-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-yellow-400">📚 Learn Islamic Hadith</h2>
        <button
          onClick={toggleLanguage}
          className="bg-yellow-400 text-black px-4 py-2 rounded-xl font-semibold"
        >
          {language === "en" ? "Arabic" : language === "ar" ? "Bangla" : "English"}
        </button>
      </div>

      {/* ================= CATEGORY VIEW ================= */}
      {!selectedCategory && (
        <>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentCategories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className="cursor-pointer p-6 rounded-2xl bg-black/60 border border-yellow-400/20 hover:scale-105 transition"
              >
                {cat.title}
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
            <button
              disabled={categoryPage === 1}
              onClick={() => setCategoryPage(categoryPage - 1)}
              className="px-4 py-2 bg-yellow-400 text-black rounded-xl disabled:opacity-40"
            >
              Prev
            </button>
            {renderPagination()}
            <button
              disabled={categoryPage === totalCategoryPages}
              onClick={() => setCategoryPage(categoryPage + 1)}
              className="px-4 py-2 bg-yellow-400 text-black rounded-xl disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* ================= HADITH LIST ================= */}
      {selectedCategory && (
        <>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setHadiths([]);
              setSelectedHadith(null);
            }}
            className="mb-6 bg-yellow-400 text-black px-4 py-2 rounded-xl"
          >
            ← Back
          </button>

          {loading && <p className="text-center text-gray-400">Loading...</p>}

          <div className="space-y-6">
            {hadiths.map((hadith) => (
              <div
                key={hadith.id}
                onClick={() => openHadith(hadith.id)}
                className="bg-black/60 p-6 rounded-2xl border border-yellow-400/20 cursor-pointer hover:border-yellow-400 transition"
              >
                <h4 className="text-yellow-400 font-semibold mb-2">{hadith.title}</h4>
                <p className="text-sm line-clamp-3">{hadith.hadeeth}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================= MODAL ================= */}
      {selectedHadith && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center p-6 z-50">
          <div className="bg-[#031c0d] max-w-2xl w-full p-8 rounded-3xl overflow-y-auto max-h-[80vh]">
            <button onClick={() => setSelectedHadith(null)} className="text-red-400 mb-4">
              Close ✕
            </button>
            <h3 className="text-yellow-400 font-bold mb-4">{selectedHadith.title}</h3>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">{selectedHadith.hadeeth}</p>
          </div>
        </div>
      )}

      {/* Tailwind Pagination Styles */}
      <style>
        {`
          .page-btn {
            padding: 6px 12px;
            border-radius: 8px;
            border: 1px solid rgba(250,204,21,0.3);
            background: rgba(0,0,0,0.6);
            transition: 0.3s;
          }
          .page-btn:hover {
            background: #facc15;
            color: black;
          }
          .active-page {
            background: #facc15;
            color: black;
          }
        `}
      </style>
    </section>
  );
}