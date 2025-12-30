function Hero() {
  return (
    <section
    id="hero" 
    className="min-h-screen w-full flex flex-col justify-between p-10">
      <h1 className="landing-heading">Integral Cup</h1>

      <div className="w-1/2 flex flex-col gap-4">
        <div className="landing-subheading">
          India's Premier Mathematics Grand Prix
        </div>
        <p>
          Experience the ultimate mathematics competition across India's top
          institutions. Two seasons, eight diverse tracks, and one extraordinary
          journey to mathematical excellence
        </p>
      </div>
    </section>
  );
}

export default Hero;
