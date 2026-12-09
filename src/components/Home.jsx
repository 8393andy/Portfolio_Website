import React from "react";
import { BiLogoGithub, BiLogoLinkedin } from "react-icons/bi";

const Home = () => {
  return (
    <div
      id="home"
      className="flex min-h-screen w-full flex-col items-center justify-center"
    >
      <div className="flex flex-col items-center justify-center gap-8 p-5 text-center">
        <img
          src={`${import.meta.env.BASE_URL}image.jpg`}
          alt=""
          className="w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] rounded-full"
        />

        <div className="space-y-1 sm:space-y-3">
          <h1 className="bg-gradient-to-r bg-black bg-clip-text text-4xl font-semibold leading-normal text-transparent pb-2 md:text-5xl lg:text-6xl">
            Andy Sun
          </h1>
          <p className="max-w-[500px] text-md text-gray-500">
            I'm a Computer Science graduate from the University of Maryland, College Park, 
            with a minor in Statistics. I have experience developing full-stack web 
            applications, building backend services, and deploying applications using 
            AWS cloud services. Through academic and personal projects, I've gained experience 
            with software development, database management, version control, and 
            collaborative engineering workflows. I'm passionate about building reliable, 
            scalable applications and exploring cloud technologies and modern software 
            engineering practices.
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="flex gap-3">
          <a
            href="https://github.com/8393andy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <BiLogoGithub className="h-10 w-10 cursor-pointer rounded-full border-2 border-transparent bg-[#334155] p-2 text-white transition-all duration-200 hover:scale-110 hover:border-[#3B82F6] hover:bg-white hover:text-[#3B82F6] md:h-12 md:w-12" />
          </a>

          <a
            href="https://www.linkedin.com/in/andy-sun-a1b8ba347/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <BiLogoLinkedin className="h-10 w-10 cursor-pointer rounded-full border-2 border-transparent bg-[#334155] p-2 text-white transition-all duration-200 hover:scale-110 hover:border-[#3B82F6] hover:bg-white hover:text-[#3B82F6] md:h-12 md:w-12" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
