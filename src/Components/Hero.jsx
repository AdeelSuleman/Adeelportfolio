import { motion } from "framer-motion"
import { styles } from "../Styles"
import  { ComputerCanvas } from "./Canvas/Computer"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Button } from "./Button";



const Hero = () => {

  let h1Text = useRef();
  let pText = useRef();
  let divLine = useRef();


  useGSAP(() => {
    gsap.from(h1Text.current , {
      y : -200,
      duration : 1.5,
      delay : 0.5,
      opacity : 0
    })

    gsap.from(pText.current,{
      y : 400,
      duration : 1.5,
      delay : 0.3,
      stagger :  0.5,
      opacity : 0
    })

    gsap.from(divLine.current,{
      x : -300,
      duration : 1.5,
      delay : 0.5,
      ease : 'power2.inOut',
      opacity : 0
    })
  })

  return (
    <section className={`relative w-full lg:h-[105vh] md:h-[95vh] h-[100vh] mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-20`}
      >
        <div ref={divLine} className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#d68c45]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div className="mb-[50px] z-10 relative">
          <h1 ref={h1Text} className={`${styles.heroHeadText} text-white `}>
            I'm <span className='text-[#d68c45]'>Adeel Suleman</span>
          </h1>
          <p ref={pText} className={`${styles.heroSubText} mt-2 text-white-100 pb-5`}>
            I develop 3D visuals, user <br className='sm:block hidden' />
            interfaces and web applications
          </p>
          <Button text={"Explore Our Projects"} link={"/portfolio"} />
          <br className=""/>
          <Button text={"Contact"} link={"/portfolio"} />
        </div>
      </div>

      <ComputerCanvas />

      <div className='absolute xs:bottom-10 bottom-10 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[30px] h-[54px] rounded-3xl border-2 border-secondary flex justify-center items-start p-1'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  )
}

export default Hero 