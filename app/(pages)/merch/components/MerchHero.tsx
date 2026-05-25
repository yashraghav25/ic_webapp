export default function MerchHero() {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex flex-col justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-70"
      >
        <source src="/hero-bg-video.mp4" type="video/mp4" />
      </video>

      {/* Content */}
      <div className="relative z-20 px-6 md:px-16 w-full max-w-7xl mx-auto flex flex-col gap-4">
        <h1 className="text-4xl md:text-8xl font-black uppercase font-parabolica tracking-tight text-white">
          MERCHANDISE
        </h1>
        <div className="flex items-center gap-6 w-full max-w-3xl">
          <p className="text-sm md:text-base text-gray-300 whitespace-nowrap">
            Feel the soul of the Integral Cup
            <br />
            competition
          </p>
          <div className="flex-1 h-[1px] bg-white/40" />
        </div>
      </div>
    </section>
  );
}
