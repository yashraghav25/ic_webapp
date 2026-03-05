import Image from "next/image";

function AboutUsMission() {
  return (
    <section className="relative px-6 md:px-16 pt-20 pb-20 bg-black text-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Header Section */}
        <h2 className="text-[2rem] font-black uppercase leading-tight mb-20 max-w-5xl font-parabolica">
          <span className="text-[#FF3B30]">
            OUR MISSION IS TO EMPOWER THE
          </span>{" "}
          <span className="text-[#333333]">
            NEXT GENERATION OF INNOVATORS, EDUCATORS, AND RESEARCHERS TO BUILD A
            VIKSIT BHARAT 2047
          </span>
        </h2>

        {/* Content Content - Image Overlap */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Image */}
          <div className="lg:col-span-7 relative z-10">
            <div className="relative aspect-4/3 w-full overflow-hidden grayscale">
              <Image
                src="/about-us-hero.png"
                alt="Student speaking at podium"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Card */}
          <div className="relative lg:col-span-5">
            <div
              className="
                bg-[#1A1A1A] p-6 md:p-12 shadow-2xl
                mt-8
                lg:mt-0
                lg:absolute
                lg:top-1/2
                lg:-translate-y-1/2
                lg:-left-24
                z-20
                max-w-xl
                font-switzer
              "
            >
              <h3 className="text-xl md:text-2xl font-bold mb-6 text-white uppercase">
                WE EMPOWER STUDENTS TO BUILD INDIA'S STEM FUTURE
              </h3>

              <div className="space-y-6 text-gray-300 text-[0.875rem]  leading-relaxed">
                <p>
                  STEMvibe Foundation discovers and nurtures India's next generation of mathematical talent. We create rigorous competitions, exclusive talent networks, and direct pathways connecting undergraduate brilliance with leading academic institutions, quantitative firms, tech companies, and research labs. The Integral Cup is our flagship championship- designed not merely to test knowledge, but to identify minds capable of advancing mathematics through research, innovation, and applied problem-solving at the highest levels.
                </p>
                {/* <p>
                  STEMvibe Foundation transforms undergraduate education by creating pathways from classroom learning to research excellence. We address India's brain drain and researcher gap by connecting students with mentors, competitions, and opportunities that inspire STEM careers beyond software development.Through The Integral Cup, IIWCPC, and digital platforms, we've reached 100,000+ students across India's premier institutions. Our goal: make India a global STEM powerhouse by 2047 by nurturing the researchers, innovators, and leaders who will define tomorrow's deep-tech landscape.
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>


  );
}

export default AboutUsMission;
