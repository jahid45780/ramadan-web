import AnimatedCrescent from "@/Help/AnimatedCrescent";


export default function RamadanHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0f5132] via-[#063b2a] to-black text-white">
  
      {/* Glow Effects */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-[#C6A85E]/20 rounded-full blur-[120px] top-[-80px] left-[-80px]"></div>
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-green-600/20 rounded-full blur-[120px] bottom-[-80px] right-[-80px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28 text-center space-y-6">
          <div className="absolute top-16 right-10">
    <AnimatedCrescent />
  </div>

        <span className="text-xs sm:text-sm tracking-[6px] uppercase text-[#C6A85E]">
          🌙 Ramadan Kareem 1446H
        </span>

        <h1 className="font-bold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Welcome to the Blessed
          <span className="block text-[#C6A85E] mt-2">
            Month of Ramadan
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base md:text-lg">
          A sacred month of fasting, reflection and spiritual growth.
          Read the Holy Qur’an, check Sehri & Iftar time,
          and strengthen your faith.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button className="px-6 py-3 bg-[#C6A85E] text-black font-semibold rounded-full hover:scale-105 transition duration-300 shadow-lg">
            📖 Read Quran
          </button>

          <button className="px-6 py-3 border border-[#C6A85E] text-[#C6A85E] rounded-full hover:bg-[#C6A85E] hover:text-black transition duration-300">
            🕌 Prayer Times
          </button>
        </div>
      </div>


    </section>
  );
}