"use client";

import { memo } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import "react-vertical-timeline-component/style.min.css";
import Image from "next/image";
import { styles } from "../Styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../Utils/motion";
import "../index.css";
import Johar from "../assets/company/Johar.webp";
import techaventus from "../assets/company/techaventusLogo.webp";
import daraz from "../assets/company/Daraz.webp";
import codenthic from "../assets/company/Codenthic.webp";
import fluxigo from "../assets/company/Fluxigo.webp";
import Link from "next/link";

const experiences = [
  {
    title: "Web Developer | GoHighLevel (CRM) Developer",
    company_name: "Tech Aventus",
    icon: techaventus,
    iconBg: "#1a1a2e",
    date: "Jun 2023 – November 2026",
    points: [
      "Develop responsive web applications using React.js, Next.js, JavaScript, HTML5, Tailwind CSS, Wordpress, Webflow, Square Space, GoHighLevel (CRM) and modern frontend practices.",
      "Build and customize GoHighLevel CRM solutions including funnels, landing pages, forms, calendars, workflows, and automations.",
      "Integrate REST APIs and third-party services for dynamic applications and CRM workflows.",
      "Develop reusable UI components and maintain clean, scalable frontend architecture.",
      "Collaborate with designers, backend developers, and stakeholders to deliver responsive, user-focused solutions.",
    ],
    url: "https://www.linkedin.com/company/techaventus-pvt-ltd/",
  },
  {
    title: "GoHighLevel (CRM) Developer | Part-Time Remote Contract",
    company_name: "Fluxigo",
    icon: fluxigo,
    iconBg: "#1a1a2e",
    date: "June 2026 – July 2026",
    points: [
      "Worked remotely as a GoHighLevel (CRM) Developer, creating and managing CRM solutions based on business requirements.",
      "Created and managed GoHighLevel websites, landing pages, sales funnels, workflows, automations, calendars, forms, and client onboarding systems.",
      "Provided customized GoHighLevel solutions based on client and business requirements.",
      "Supported CRM setup, workflow configuration, and day-to-day technical implementation.",
    ],
    url: "https://fluxigo.com/",
  },
  {
    title: "Intermediate Frontend Developer — Remote Contract",
    company_name: "Codenthic",
    icon: codenthic,
    iconBg: "#1a1a2e",
    date: "Nov 2024 – January 2025",
    points: [
      "Developed responsive web applications using JavaScript and modern frontend practices.",
      "Converted Figma designs into responsive, pixel-accurate interfaces using reusable components.",
      "Maintained clean code and delivered features within a short-term remote contract.",
    ],
    url: "https://www.linkedin.com/company/codenthic",
  },
  {
    title: "React JS Developer",
    company_name: "Johar Software House",
    icon: Johar,
    iconBg: "#1a1a2e",
    date: "July 2022 – Feb 2024",
    points: [
      "Started as an Intern and advanced to a React.js Developer, gaining hands-on experience in building scalable, high-performance web applications.",
      "Developed interactive user interfaces using React.js, JavaScript, HTML, and CSS, ensuring clean, maintainable code and optimized front-end performance.",
      "Collaborated with designers and backend developers to deliver seamless UI/UX experiences and meet project deadlines efficiently.",
    ],
    url: "https://joharhouse.com/",
  },
  {
    title: "Inventory Associate",
    company_name: "Daraz",
    icon: daraz,
    iconBg: "#1a1a2e",
    date: "Feb 2019 – July 2021",
    points: [
      "Managed product inventory and data records using Excel and Word, ensuring accurate stock tracking and timely updates.",
    ],
    url: "https://www.daraz.pk/",
  },
];

const ExperienceCard = memo(({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: "#0b132b",
      color: "#fff",
      boxShadow: "none",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "8px",
      padding: "1.5rem",
    }}
    contentArrowStyle={{ borderRight: "7px solid #0b132b" }}
    date={
      <span
        style={{
          color: "#d68c45",
          fontWeight: 600,
          fontSize: "14px",
        }}
      >
        {experience.date}
      </span>
    }
    iconStyle={{
      background: experience.iconBg,
      border: "2px solid #d68c45",
      boxShadow: "0 0 0 4px #0b132b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <Link
          href={experience.url}
          className="flex items-center justify-center w-full h-full"
        >
          <Image
            src={experience.icon}
            alt={`${experience.company_name} logo`}
            loading="lazy"
            width={40}
            height={40}
            className="object-contain"
            style={{ width: "65%", height: "65%" }}
          />
        </Link>
      </div>
    }
  >
    <div>
      <h3
        style={{
          color: "#d68c45",
          fontSize: "20px",
          fontWeight: 700,
          margin: 0,
        }}
      >
      <Link href={experience.url}>
        {experience.company_name}
      </Link>
      </h3>
      <p
        style={{
          color: "#aaa6c3",
          fontSize: "16px",
          fontWeight: 500,
          margin: "4px 0 0 0",
        }}
      >
        {experience.title}
      </p>
    </div>

    <ul className="mt-4 list-disc ml-5 space-y-2">
      {experience.points.map((point, i) => (
        <li
          key={`experience-point-${i}`}
          style={{
            color: "#ddd",
            fontSize: "14px",
            lineHeight: "1.6",
          }}
        >
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
));

ExperienceCard.displayName = "ExperienceCard";

const Experience = () => {
  return (
    <section>
      <motion.div variants={textVariant()} viewport={{ once: true }}>
        <p className={styles.sectionSubText}>What I have done so far</p>
        <h2 className={styles.sectionHeadText}>Work Experience.</h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline lineColor="#d68c45">
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} experience={exp} />
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};

export default SectionWrapper(memo(Experience), "work");
