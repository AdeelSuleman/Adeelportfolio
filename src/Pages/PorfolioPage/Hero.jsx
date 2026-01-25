import React from 'react'
import { motion } from "framer-motion";
import ProjectCylinder from '../../Components/ProjectCylinder'

const Hero = () => {
  return (
    <section className='xs:h-[350px] md:h-[550px] lg:h-[100vh] relative'>
    <ProjectCylinder />

    {/* Scroll Indicator */}
          {/* <div className="absolute xs:bottom-0 bottom-0 w-full flex justify-center items-center cursor-pointer z-0">
            <div
              className="w-[30px] h-[54px] rounded-3xl border-2 border-secondary flex justify-center items-start p-1 cursor-pointer"
              onClick={() => {
                const section = document.getElementById("project");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              <motion.div
                animate={{ y: [0, 24, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
                className="w-3 h-3 rounded-full bg-secondary"
                aria-hidden="true"
              />
            </div>
          </div> */}
    </section>
  )
}

export default Hero