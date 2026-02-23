import RamadanHero from "@/components/RamadanHero";
import ThemeToggle from "@/ThemeToggle/ThemeToggle";
import CountdownTimer from "@/components/CountdownTimer";
import PrayerTimes from "@/components/PrayerTimes";
import QuranReader from "@/components/QuranVerse";
// import AnimatedCrescent from "@/components/AnimatedCrescent";
import { usePrayerTimes } from "@/hooks/usePrayerTimes";
import AnimatedCrescent from "@/Help/AnimatedCrescent";
import DailyDua from "@/components/DailyDua";
import IslamicSections from "@/components/LearnIslamic";
import ZakatCalculatorMultiLang from "@/components/ZakatCalculatorMultiLang";
import Footer from "@/components/Footer";

export default function Home() {
  const { timings, loading } = usePrayerTimes();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#0f172a] via-[#063b2a] to-black text-white">
      
      {/* Hero Section */}
      <div className="relative z-10">
        <RamadanHero />
      </div>

      {/* Theme Toggle */}
      <div className="px-6 sm:px-12 mt-6 flex justify-end relative z-10">
        <ThemeToggle />
      </div>

      {/* Countdown + Prayer Times */}
      <div className="px-6 sm:px-12  mt-10 flex flex-col lg:flex-row lg:space-x-8 gap-6 relative z-10">
        {loading ? (
          <p className="text-center w-full">Detecting your location...</p>
        ) : timings ? (
          <>
            <div className="flex-1">
              <CountdownTimer timings={timings} />
            </div>
            <div className="flex-1">
              <PrayerTimes timings={timings} />
            </div>
          </>
        ) : (
          <p className="text-center w-full">Unable to fetch timings</p>
        )}
      </div>

      {/* Quran Reader Section */}
      <DailyDua/>
      <div className="px-6 sm:px-12 mt-12 mb-20 relative z-10">
        <h2 className="text-2xl font-bold mb-4 text-center">📖 Read Full Quran</h2>
        <QuranReader />
      </div>

      <IslamicSections/>
     
      <ZakatCalculatorMultiLang/>

      <Footer/>


      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Animated Crescent Moon */}
        <div className="absolute top-16 right-8 animate-bounce-slow">
          <AnimatedCrescent />
        </div>

        

    

        {/* Glow Effects */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-white/10 rounded-full blur-[120px] top-[-80px] left-[-80px] animate-pulse-slow"></div>
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-green-600/10 rounded-full blur-[120px] bottom-[-80px] right-[-80px] animate-pulse-slow"></div>
      </div>
    </div>
  );
}