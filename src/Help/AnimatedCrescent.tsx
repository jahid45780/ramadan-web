


export default function AnimatedCrescentPhoto() {
  return (
    <div className="relative w-24 h-24 sm:w-32 sm:h-32">
      {/* Moon Image */}
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZcd9_vyTxjZo1om-EaEGVi7s3i2z1seUfzA&s"
        alt="Crescent Moon"
        className="rounded-full shadow-[0_0_40px_rgba(255,255,255,0.6)] animate-pulse"
        style={{ objectFit: "cover" }}
      />

      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-white opacity-20 blur-2xl animate-glow"></div>

      
    </div>
  );
}