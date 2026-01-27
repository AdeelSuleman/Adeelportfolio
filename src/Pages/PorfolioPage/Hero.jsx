import React from 'react'
import { motion } from "framer-motion";
import ProjectCylinder from '../../Components/ProjectCylinder'

const Hero = () => {
  return (
    <section className='xs:h-[350px] md:h-[550px] lg:h-[100vh] relative w-full'>
    <ProjectCylinder />
    </section>
  )
}

export default Hero