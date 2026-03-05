import TeamCard from "./TeamCard";
import {
  CORE_TEAM,
  HEADS,
  CONTRIBUTORS,
  DEVELOPER,
  SAMPLE_SPACE,
  STUDENTS,
} from "../constants/team";

export default function TeamSection() {
  return (
    <section className="bg-black text-white py-16 md:py-32 px-6 md:px-16">
      {/* Heading */}
      <h2 className="text-center text-4xl md:text-5xl font-black uppercase mb-12 md:mb-24 font-parabolica">
        Meet the <span className="text-[#FF3B30]">Team</span>
      </h2>

      {/* Core Team */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto font-switzer">
        {CORE_TEAM.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div>

      {/* Head */}
      <div className="mt-16 md:mt-32 flex flex-col md:flex-row justify-center gap-8 md:gap-0 font-switzer">
        {HEADS.map((member) => (
          <div key={member.name} className="max-w-sm w-full md:w-auto">
            <TeamCard {...member} />
          </div>
        ))}
      </div>

      {/* Contributors */}
      <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-7 gap-4 max-w-6xl mx-auto font-switzer">
        {CONTRIBUTORS.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div>

      {/* Developer */}
      <div className="mt-16 md:mt-32 flex flex-col md:flex-row justify-center gap-8 md:gap-0 font-switzer">
        {DEVELOPER.map((member) => (
          <div key={member.name} className="max-w-sm w-full md:w-auto">
            <TeamCard {...member} />
          </div>
        ))}
      </div>

      {/* Sample Space */}
      {/* <div className="mt-32 flex justify-center">
        {SAMPLE_SPACE.map((member) => (
          <div key={member.name} className="max-w-sm">
            <TeamCard {...member} />
          </div>
        ))}
      </div> */}

      {/* Students */}
      {/* <div className="mt-20 grid grid-cols-3 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
        {STUDENTS.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div> */}
    </section>
  );
}
