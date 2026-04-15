import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import {
  FaProjectDiagram,
  FaChartLine,
  FaMapMarkedAlt,
  FaRegLightbulb,
  FaCogs,
  FaUserTie,
} from "react-icons/fa";
import {
  SiMicrosoftexcel,
  SiGoogleanalytics,
  SiHubspot,
} from "react-icons/si";

import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";

//  data
export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Project Governance",
        icons: [
          FaProjectDiagram,
          FaUserTie,
          FaCogs,
        ],
      },
      {
        title: "Data & Strategy",
        icons: [FaChartLine, SiMicrosoftexcel, SiGoogleanalytics],
      },
      {
        title: "KSA Integration",
        icons: [FaMapMarkedAlt, FaRegLightbulb],
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "Project Manager - CARE PRO, Jeddah KSA",
        stage: "Dec 2024 - Present",
      },
      {
        title: "Admin Manager - Eureka Aqua Trading LLC, Dubai UAE",
        stage: "Mar 2018 - Jan 2021",
      },
      {
        title: "Shift Supervisor - Super Tannery Limited",
        stage: "May 2013 - Dec 2017",
      },
    ],
  },
  {
    title: "credentials",
    info: [
      {
        title: "Digital Marketing Master Programme",
        stage: "2010",
      },
      {
        title: "Industrial Accounting Certification - ICA Kolkata",
        stage: "2006",
      },
      {
        title: "Bachelor of Commerce (B.Com) - CSJM",
        stage: "2006",
      },
      {
        title: "Diploma in Computer Programming - Kanpur",
        stage: "2001",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />



      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
        {/* text */}
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Orchestrating <span className="text-accent">growth</span> and KSA compliance.
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            With over 10 years spanning KSA and the UAE, I optimize team efficiency, supply chains, and Qiwa/GOSI labor compliance to deliver high-value multi-disciplinary projects under budget.
          </motion.p>

          {/* counters */}
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              {/* experience */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={10} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Years of experience.
                </div>
              </div>

              {/* clients */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={100} duration={5} />%
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  KSA Market Compliance.
                </div>
              </div>

              {/* projects */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={50} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Vendors Negotiated.
                </div>
              </div>

              {/* awards */}
              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={3} duration={5} />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Major Multi-Nationals.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* info */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] h-[480px]"
        >
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-[100%] after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-center text-white/60"
              >
                {/* title */}
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                <div className="hidden md:flex">-</div>
                <div>{item.stage}</div>

                <div className="flex gap-x-4">
                  {/* icons */}
                  {item.icons?.map((Icon, iconI) => (
                    <div key={iconI} className="text-2xl text-white">
                      <Icon />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-4 left-0 w-full text-center pointer-events-auto z-50">
        <a 
          href="https://khan.linux-aios.com" 
          target="_blank" 
          rel="noreferrer" 
          className="text-[8px] text-white/20 hover:text-white/50 transition-all uppercase tracking-widest"
        >
          Made by MFK
        </a>
      </div>
    </div>
  );
};

export default About;
