import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";


const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 pb-24  px-[9vw] mx-auto font-sans bg-skills-gradient skill clip-path-custom "
    >
      {/* Section Title  */}
      <div className="text-center mb-3">
        <h2 className="text-3xl sm:text-4xl font-bold text-white sk">SKILLS</h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
        <p className="text-gray-300 mt-4 text-lg font-semibold">
          A collection of my technical skills and expertise honed through
          various projects and experience
        </p>
      </div>

      {/* Skills Categories  */}
      <div className="grid grid-cols-1 md:grid-cols-2 justify-center gap-8 py-10">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="bg-gray-900 backdrop-blur-md px-6 sm:px-8 py-6 rounded-2xl border border-gray-800 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-300 mb-4 text-center">
              {category.title}
            </h3>

            {/* Skills Iteams  */}
            <Tilt
              className="  rounded-full"
              tiltMaxAngleX={20}
              tiltMaxAngleY={20}
              perspective={1000}
              scale={1}
              transitionSpeed={1000}
              gyroscope={true}
            >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ">
              {category.skills.map((Skill) => (
                <div
                  key={Skill.name} style={{height: 'auto'}}
                  className="flex items-center justify-center space-x-1 md:w-38 border border-gray-700 rounded-2xl  py-3 px-4 hover:border-[#8245ec] transition"
                >
                  <img
                    src={Skill.logo}
                    alt={`${Skill.name} logo`}
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
                  <span className="text-xs md:text-sm text-gray-300">
                    {Skill.name}
                  </span>
                </div>
              ))}
            </div>
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
