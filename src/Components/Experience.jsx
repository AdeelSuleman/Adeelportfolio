import { memo } from "react";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import "react-vertical-timeline-component/style.min.css";
import { styles } from "../Styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../Utils/motion";
import "../index.css";
import Johar from "../assets/company/Johar.webp";
import techaventus from "../assets/company/techaventusLogo.webp";
import daraz from "../assets/company/Daraz.webp";

// ✅ Memoized Card
const ExperienceCard = memo(({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#0b132b", color: "#d68c45" }}
    contentArrowStyle={{ borderRight: "7px solid #F60100" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
      <picture className="flex flex-col justify-center items-center">
        <source srcSet={experience.icon} type="image/webp" />
        <img
          src={experience.icon}
          alt={`${experience.company_name} logo`}
          loading="lazy"
          decoding="async"
          width="48"
          height="48"
          className="w-[60%] h-[60%] object-contain"
        />
      </picture>
      </div>
    }
  >
    <div>
      <h3 className="text-[#d68c45] text-[24px] font-bold">
        {experience.title}
      </h3>
      <p
        className="text-secondary text-[16px] font-semibold"
        style={{ margin: 0 }}
      >
        {experience.company_name}
      </p>
    </div>

    <ul className="mt-5 list-disc ml-5 space-y-2">
      {experience.points.map((point, i) => (
        <li
          key={`experience-point-${i}`}
          className="text-white text-[14px] pl-1 tracking-wider"
        >
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
));

const Experience = () => {
  const experiences = [
    {
      title: "Web Developer",
      company_name: "Tech Aventus",
      icon: techaventus,
      iconBg: "#fff",
      iconBorder: "#1252A1",
      date: `Jun 2024 - ${new Date().getFullYear()} Present`,
      points: [
            "Develop and maintain dynamic, responsive websites using React JS, HTML, CSS, Tailwind CSS, JavaScript, WordPress, Webflow, Squarespace, and GoHighLevel, ensuring optimized performance and user experience.",
            "Design and implement automation workflows using platforms like GoHighLevel, Pabbly, Make (Integromat), and Zapier to streamline business operations and enhance productivity.",
            "Collaborate with cross-functional teams to integrate CRM systems, APIs, and custom automation solutions tailored to client needs.",
          ],
    },
    {
      title: "React JS Developer",
      company_name: "Johar Software House",
      icon: Johar,
      iconBg: "#E6DEDD",
      iconBorder: "#df2b2f",
      date: "July 2021 - Feb 2024",
      points: [
            "Started as an Intern and advanced to a React.js Developer, gaining hands-on experience in building scalable, high-performance web applications.",
            "Developed interactive user interfaces using React.js, JavaScript, HTML, and CSS, ensuring clean, maintainable code and optimized front-end performance.",
            "Collaborated with designers and backend developers to deliver seamless UI/UX experiences and meet project deadlines efficiently.",
          ],
    },
    {
      title: "Inventory Associate",
      company_name: "Daraz",
      icon: daraz,
      iconBg: "#fff",
      iconBorder: "#F05923",
      date: "Feb 2019 - July 2021",
      points: [
            "Managed product inventory and data records using Excel, Word, ensuring accurate stock tracking and timely updates.",
          ],
    },
  ];

  return (
    <section>
      {/* Heading */}
      <motion.div
        variants={textVariant()}
        viewport={{ once: true }}   // ✅ animate once
      >
        <p className={styles.sectionSubText}>What I have done so far</p>
        <h2 className={styles.sectionHeadText}>Work Experience.</h2>
      </motion.div>

      {/* Timeline */}
      <div className="mt-20 flex flex-col">
        <VerticalTimeline>
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} experience={exp} />
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};

export default SectionWrapper(memo(Experience), "work");