import GradientSpheres from "../components/GradientSpheres";
import TitleHeader from "../components/TitleHeader";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-20 px-5 md:px-10 lg:px-20 overflow-hidden"
    >
      {/* Background spheres for effect */}
      <GradientSpheres
        sphere1Class="experience-gradient-sphere experience-sphere-1"
        sphere2Class="experience-gradient-sphere experience-sphere-2"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <TitleHeader
          title="Professional Experience"
          number="03"
          text="Roles, Contributions & Learnings"
        />

        <div className="mt-10 md:mt-16 grid grid-cols-12 gap-5">
          {/* ABW Curious Intern Card */}
          <div className="card col-span-12">
            <div className="bg-black-300 rounded-2xl p-7 w-full h-full flex flex-col justify-between">
              <h2 className="gradient-title text-2xl font-medium">
                Web Developer Intern
              </h2>
              <p className="mt-2 text-lg text-gray-300">
                <span className="font-semibold">ABW Curious Company Pvt Ltd</span>
                <br />
                <span className="text-sm text-gray-400">[ 15 Aug 2025 ] – [ Present ]</span>
              </p>
              <p className="mt-3 text-base">
                Worked on building dynamic and responsive websites using HTML, CSS,
                JavaScript, and modern frameworks including React, Vue, and Angular.
                Implemented UI/UX improvements and collaborated with cross-functional
                teams to deliver high-quality web solutions.
              </p>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
