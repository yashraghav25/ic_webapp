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
    <section className="bg-black text-white py-32 px-6">
      {/* Heading */}
      <h2 className="text-center text-5xl font-black uppercase mb-24 font-parabolica">
        Meet the <span className="text-[#FF3B30]">Team</span>
      </h2>

      {/* Core Team */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {CORE_TEAM.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div>

      {/* Head */}
      <div className="mt-32 flex justify-center">
        {HEADS.map((member) => (
          <div key={member.name} className="max-w-sm">
            <TeamCard {...member} />
          </div>
        ))}
      </div>

      {/* Contributors */}
      <div className="mt-20 grid grid-cols-3 md:grid-cols-7 gap-4 max-w-6xl mx-auto">
        {CONTRIBUTORS.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div>

      {/* Developer */}
      <div className="mt-32 flex justify-center">
        {DEVELOPER.map((member) => (
          <div key={member.name} className="max-w-sm">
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
