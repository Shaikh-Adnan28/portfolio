import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import Profileimg from "../../assets/adnan.png";

const About = () => {
  return (
    <section
  id="about"
  className="pt-4 font-sans mt-8 md:mt-16 lg:mt-24"
>
  <div className="max-w-[90%] md:max-w-[80%] mx-auto flex flex-col-reverse md:flex-row justify-between items-center">
    
    {/* left section */}
    <div className="md:w-1/2 text-left mt-8 md:mt-0">
    
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
        Adnan Shaikh
      </h2>

      <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#8245ec] leading-tight">
        <span className="text-white">I am a{" "}</span>
        <ReactTypingEffect
          text={["Frontend Developer", "Web Designer"]}
          speed={100}
          eraseSpeed={50}
          typingDelay={500}
          eraseDelay={2000}
          cursorRenderer={() => <span className="text-[#8245ec]"></span>}
        />
      </h3>

      <p className="text-base sm:text-lg md:text-lg text-gray-300 mb-10 mt-8 leading-relaxed">
         Skilled in front-end and
        web-design development, I specialize in JavaScript and React
        along with other modern technologies to create seamless user
        experiences and efficient solutions.
      </p>

      <a
        href="https://drive.google.com/file/d/1kbZvqJHz4wPaPy7SSSBIIFCFsMq7H0QG/view"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-white py-3 px-8 rounded-full mt-2 text-lg font-bold transition duration-300 transform hover:scale"
        style={{
          background: "linear-gradient(90deg, #8245ec, #a855f7)",
          boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
        }}
      >
        DOWNLOAD CV
      </a>
    </div>

    {/* right side */}
    <div className="md:w-1/2 ml-5 h-100 flex justify-center md:justify-end main-right overflow-hidden border-4 sm:border-0 ">
      <div
        className="w-48 h-48 sm:h-64 md:w-[30rem] md:h-[30rem] "
        // tiltMaxAngleX={20}
        // tiltMaxAngleY={20}
        // perspective={1000}
        // scale={1}
        // transitionSpeed={1000}
        // gyroscope={true}
      >
        <img
          src={Profileimg}
          alt="Adnan Shaikh"
          className="w-full h-full  object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
          style={{objectPosition: 'top'}}
        />
      </div>
    </div>

  </div>
</section>

  );
};

export default About;
