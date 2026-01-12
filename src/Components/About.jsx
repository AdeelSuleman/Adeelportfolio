import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../Styles";
import { fadeIn, textVariant } from "../Utils/motion";
import { SectionWrapper } from "../hoc";
import porfile from "../assets/adeel.png";
import "../index.css";
import { mobile, backend, creator, web } from "../assets";
import { Button } from "./Button";

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[250px] w-full ">
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
        className="w-full backgrund p-[1px] rounded-[20px] card-shadow"
      >
        <div
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="bg-[#0b132b]  rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
        >
          <img src={icon} alt={title} className="w-16 h-16 object-contain" />
          <h3 className="text-white text-[20px] font-bold text-center">
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  const services = [
    {
      title: "Web Developer",
      icon: web,
    },
    {
      title: "Frontend Developer",
      icon: mobile,
    },
    {
      title: "Backend Developer",
      icon: backend,
    },
    {
      title: "Go High Level (CRM)",
      icon: creator,
    },
  ];

  return (
    <>
      <section className="bg-transparent grid xs:grid-cols-1 md:grid-cols-2 items-start">
        {/* Left Side */}
        <div className="xs:order-2 md:order-1">
          <div className="xs:hidden md:inline">
            <p className=" bg-[#0B0D19] text-[#dfd9ff] px-4 py-2 mb-2 rounded-full inline-block w-fit border border-[#D68C45]">
              About Me
            </p>
            <h2 className="font-black xs:text-[30px] lg:text-[40px]">
              Bridging Creativity with Code & Automation
            </h2>
          </div>

          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
          >
            {/* I'm a Web developer with experience in JavaScript, HTML, CSS,
      Bootstrap, PHP, MySQL, MS SQL Server, MongoDB and expertise in frameworks
      like React.js, Node.js, Express.js, Three.js and Tailwind CSS. I'm a quick
      learner and collaborate closely with clients to create efficient,
      scalable, and user-friendly solutions that solve real-world problems.
      Let's work together to bring your ideas to life! */}
            I’m Adeel Suleman Front-End Developer specializing in React.js,
            Tailwind CSS, and Go High Level. I create responsive, user-focused
            web interfaces and build smart automation workflows that help
            businesses grow efficiently. My focus is on delivering clean,
            scalable, and visually engaging digital experiences that blend
            creativity with functionality.
          </motion.p>
        </div>

        {/* Right Side */}
        <div className="xs:order-1 md:order-2">
          <div className="md:hidden">
            <p className=" bg-[#0B0D19] text-[#dfd9ff] px-4 py-2 mb-2 rounded-full inline-block w-fit border border-[#D68C45]">
              About Me
            </p>
            <h2 className="font-black xs:text-[30px] lg:text-[40px]">
              Bridging Creativity with Code & Automation
            </h2>
          </div>

          <div className="relative flex justify-center items-center">
            {/* Animated Circle Rings */}
            {/* Animated Rings */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              // viewport={{ once: true }}
              className="absolute w-[220px] h-[220px] lg:w-[280px] lg:h-[280px] rounded-full border-[3px] border-[#D68C45] animate-spin-slow"
            ></motion.div>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              // viewport={{ once: true }}
              className="absolute w-[280px] h-[280px] lg:w-[360px] lg:h-[360px] rounded-full border-2 border-[#D68C45]/60 animate-spin-reverse-slow"
            ></motion.div>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              // viewport={{ once: true }}
              className="absolute w-[340px] h-[340px] lg:w-[440px] lg:h-[440px] rounded-full border-2 border-[#D68C45]/40 animate-spin-slower"
            ></motion.div>

            {/* Profile Image */}
            <motion.img
              src={porfile} // <-- apni image ka path lagao
              alt="Adeel Suleman"
              initial={{ scale: 1, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
              className="relative w-96 object-contain"
            />
          </div>
        </div>
      </section>

      <section className=" grid grid-cols-1 md:grid-cols-2 xs:w-full lg:w-[580px] xl:-mt-28 pb-10">
        {/* box 1 */}
        <div className=" py-3 pl-3 border-0 md:border-b md:border-r xs:border-b-0 xs:border-r-0 border-gray-600 text-[14px] flex items-center gap-3">
          <h1 className="font-semibold text-[#d68c45]">Name :</h1>
          <p className="text-secondary">Adeel Suleman</p>
        </div>
        {/* box 2 */}
        <div className=" py-3 pl-3 border-0 md:border-b xs:border-b-0 border-gray-600 text-[14px] flex items-center gap-3">
          <h1 className="font-semibold text-[#d68c45]">Phone :</h1>
          <p className="text-secondary">+92 313-2445-695</p>
        </div>
        {/* box 3 */}
        <div className=" py-3 pl-3 border-0 md:border-r xs:border-r-0 border-gray-600 text-[14px] flex items-center gap-3">
          <h1 className="font-semibold text-[#d68c45]">Email :</h1>
          <p className="text-secondary">adeelsuleman29@gmail.com</p>
        </div>
        {/* box 4 */}
        <div className=" py-3 pl-3 border-0 border-gray-600 text-[14px]  flex items-center gap-3">
          <h1 className="font-semibold text-[#d68c45]">Github :</h1>
          <p className="text-secondary">Adeel Suleman</p>
        </div>
      </section>

      <div className="">
        <Button text={"Contact me"} link={"/portfolio"} />
      </div>

      <div className="mt-28 flex flex-wrap gap-10 ">
        {services.map((ser, i) => {
          return <ServiceCard key={ser.title} index={i} {...ser} />;
        })}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
