import { useState } from "react";

type Language = "en" | "bn" | "ar";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const translations: Record<Language, any> = {
  en: {
    title: "💰 Ramadan Zakat Calculator",
    description: "Calculate your Zakat based on your wealth/income.",
    inputLabel: "Your wealth / monthly income (BDT)",
    placeholder: "10000",
    button: "Calculate",
    resultLabel: "Your Zakat:",
  },
  bn: {
    title: "💰 রমজান জাকাত ক্যালকুলেটর",
    description: "আপনার সম্পদ/মাসিক আয়ের ভিত্তিতে জাকাত হিসাব করুন।",
    inputLabel: "আপনার সম্পদ/মাসিক আয় (BDT)",
    placeholder: "10000",
    button: "হিসাব করুন",
    resultLabel: "আপনার জাকাত:",
  },
  ar: {
    title: "💰 حاسبة زكاة رمضان",
    description: "احسب زكاتك بناءً على ثروتك/دخل الشهر.",
    inputLabel: "ثروتك / دخلك الشهري (BDT)",
    placeholder: "10000",
    button: "احسب",
    resultLabel: "زكاتك:",
  },
};

export default function ZakatCalculatorMultiLang() {
  const [income, setIncome] = useState<number | "">("");
  const [zakat, setZakat] = useState<number | null>(null);
  const [lang, setLang] = useState<Language>("bn");

  const t = translations[lang];

  const calculateZakat = () => {
    if (typeof income === "number" && income > 0) {
      const zakatAmount = income * 0.025; // 2.5%
      setZakat(parseFloat(zakatAmount.toFixed(2)));
    } else {
      setZakat(0);
    }
  };

  return (
    <section className=" sm:px-12 py-10 b bg-gradient-to-b from-[#0f5132] via-[#063b2a] to-black text-white  shadow-xl mt-12">
      {/* Language Toggle */}
      <div className="flex justify-center gap-3 mb-6">
        {(["bn", "en", "ar"] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-4 py-2  rounded-full font-semibold ${
              lang === l ? "bg-gold text-black" : "bg-white/10 text-white"
            }`}
          >
            {l === "bn" ? "বাংলা" : l === "en" ? "English" : "عربي"}
          </button>
        ))}
      </div>

      {/* Title & Description */}
      <h2 className="text-3xl font-bold text-center text-gold mb-2">{t.title}</h2>
      <p className="text-center text-gray-300 mb-6">{t.description}</p>

      {/* Input & Button */}
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex flex-col">
          <label className="mb-2 font-semibold text-white">{t.inputLabel}</label>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            placeholder={t.placeholder}
            className="px-4 py-2 rounded-lg bg-black/60 border border-gold text-white placeholder-gray-400"
          />
        </div>

        <button
          onClick={calculateZakat}
          className="w-full py-2 rounded-lg bg-gold text-white font-semibold hover:bg-yellow-600 transition"
        >
          {t.button}
        </button>

        {/* Result */}
        {zakat !== null && (
          <div className="mt-4 p-4 rounded-lg bg-black/60 border border-gold text-center">
            <p className="text-xl font-bold text-gold">{t.resultLabel}</p>
            <p className="text-2xl mt-2">{zakat} BDT</p>
          </div>
        )}
      </div>
    </section>
  );
}