import { motion } from "framer-motion";

import ParticlesContainer from "../components/ParticlesContainer";
import Avatar from "../components/Avatar";
import Link from "next/link";

import { fadeIn } from "../variants";

const Home = () => {
  return (
    <div className="bg-primary/60 h-full">
      {/* text */}
      <div className="w-full h-full bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
        <div className="text-center flex flex-col justify-center xl:pt-40 xl:text-left h-full container mx-auto">
          {/* title */}
          <motion.h1
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1"
          >
            Executing Strategies <br /> Delivering{" "}
            <span className="text-accent">Excellence</span>
          </motion.h1>

          {/* subtitle */}
          <motion.p
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-10 xl:mb-16"
          >
            Results-driven Senior Project Manager and Operations Specialist with 10+ years driving cross-industry 
            excellence in KSA. Expert in global supply chains, Qiwa & GOSI integrations, and strategic resource optimization.
          </motion.p>

          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-6 xl:mb-10 text-white/80 font-medium"
          >
            Jeddah, Saudi Arabia • haseeb13782@gmail.com <br />
            Phone: +966 547882943, +966 564698284
          </motion.div>

          {/* btn */}
          <motion.div
            variants={fadeIn("down", 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex justify-center xl:justify-start"
          >
            <Link 
              href="https://drive.google.com/drive/folders/1yQgRiHnZx-d2jZ30ru2Uz1b6YzcrSZGQ?usp=drive_link" 
              target="_blank" 
              rel="noreferrer"
              className="px-8 py-4 bg-accent text-white rounded-full uppercase tracking-widest font-bold hover:bg-white hover:text-accent transition-all duration-300"
            >
              Download CV
            </Link>
          </motion.div>
        </div>
      </div>
      {/* image */}
      <div className="w-[1280px] h-full absolute right-0 bottom-0">
        {/* bg img */}
        <div
          role="img"
          className="bg-none xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat w-full h-full absolute mix-blend-color-dodge translate-z-0"
          aria-hidden
        />

        {/* particles */}
        <ParticlesContainer />

        {/* avatar */}
        <motion.div
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-full h-full max-w-[450px] max-h-[450px] absolute bottom-0 right-0 lg:right-0"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
