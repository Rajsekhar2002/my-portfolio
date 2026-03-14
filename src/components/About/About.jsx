import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import profileImage from '../../assets/profile2.png';
import Tilt from 'react-parallax-tilt';

const About = () => {
  return (
<section
  id="about"
  className="
    relative
    min-h-[calc(100vh-80px)]
    pt-[96px]
    pb-32
    px-[7vw]
    lg:px-[20vw]
  "
>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Raj Sudhansu
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#8245ec]">
            <span className="text-white">I am a </span>

            <Typewriter
              words={[
                'Fullstack Developer',
                'Backend Developer',
                'Frontend Developer',
                'Coder',
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h3>
           {/* About Me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
           I am a full-stack developer with experience in building scalable web applications
           using modern front-end frameworks and robust back-end architectures, ensuring 
           performance, maintainability, and clean code practices.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1Tx6Aj_iLskSZq6zee3gxRvl4z4lqbY72/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
            className="rounded-full"
          >
            <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-110 md:h-110 rounded-full overflow-hidden border-4 border-purple-700 shadow-[0_0_30px_#8245ec]">
              <img
                src={profileImage}
                alt="Raj Sudhansu"
                className="w-full h-full object-cover"
              />
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  )
}

export default About
