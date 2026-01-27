import { styles } from "../../Styles";
import { SectionWrapper } from "../../hoc";
import "../../index.css";
import { useEffect, useMemo, useState, memo } from "react";
import { ProjectsCategory } from "../../Data/data";
import Cart from "../../Components/Cart";

// 🔒 Memoized Cart (UI SAME)
const MemoCart = memo(Cart);

const Work = () => {
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 🔥 Fetch once
  useEffect(() => {
    let mounted = true;

    fetch("https://jsonkeeper.com/b/DCUM9")
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((data) => {
        if (!mounted) return;

        if (Array.isArray(data)) {
          setProjects(data);
        } else if (Array.isArray(data?.projects)) {
          setProjects(data.projects);
        } else {
          setProjects([]);
        }
      })
      .catch(() => {
        if (mounted) setProjects([]);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // 🔥 Stable filtered list
  const filteredProjects = useMemo(() => {
    if (!Array.isArray(projects)) return [];

    if (selectedCategory === "All") return projects;

    return projects.filter(
      (project) => project.P_Category === selectedCategory
    );
  }, [projects, selectedCategory]);

  return (
    <section id="project" className="p-0 xs:-mt-28 xl:-mt-24">
      <div>
        <p className={`${styles.sectionSubText} text-center`}>My Work</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>Projects.</h2>
      </div>

      <div className="w-full flex">
        <p className="mt-3 text-secondary text-[17px] max-w-3xl mx-auto leading-[30px] text-center">
          Following projects showcase my skills and experience through real-world
          examples of my work. Each Project is briefly described with links to
          code repositories and live demos in it.
        </p>
      </div>

      {/* Categories */}
      <ul className="flex flex-wrap items-center gap-4 justify-center mt-12 rounded-lg cursor-pointer">
        {ProjectsCategory.map((cat) => (
          <li
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded transition-all duration-300
              ${
                selectedCategory === cat
                  ? "bg-[#d68c45] text-black"
                  : "bg-gray-700 text-white"
              }`}
          >
            {cat}
          </li>
        ))}
      </ul>

      {/* Projects Grid (UI SAME) */}
      <div className="mt-20 grid 
              xs:grid-cols-1 xs:w-[90%] xs:mx-auto xs:gap-4
              md:grid-cols-2 md:w-full  
              lg:grid-cols-3 lg:gap-5 xl:gap-8">
        {filteredProjects.map((project, index) => (
          <MemoCart
            key={project.P_ID ?? index}
            index={index}
            project={project}
          />
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(memo(Work), "");