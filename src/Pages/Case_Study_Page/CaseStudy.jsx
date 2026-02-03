import { memo, useEffect, useState } from "react";
import Hero_CaseStudy from "./Hero_CaseStudy";
import { useParams } from "react-router-dom";

const CaseStudy = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getProject = async () => {
      try {
        const res = await fetch("https://jsonkeeper.com/b/DCUM9");
        const data = await res.json();

        console.log("Fetched data:", data);
        console.log("Looking for ID:", id);

        let projectsArray = [];
        
        // 🟢 Handle different data formats
        if (Array.isArray(data)) {
          projectsArray = data;
        } else if (Array.isArray(data?.projects)) {
          projectsArray = data.projects;
        } else if (data?.data && Array.isArray(data.data)) {
          projectsArray = data.data;
        } else {
          console.error("Could not find projects array in data");
          setError(true);
          return;
        }

        console.log("Projects array:", projectsArray);
        console.log("Available IDs:", projectsArray.map(item => item?.P_ID));

        const found = projectsArray.find(
          (item) => item?.P_ID?.toLowerCase() === id.toLowerCase()
        );

        console.log("Found project:", found);

        if (!found) {
          setError(true);
        } else {
          setProject(found);
        }
      } catch (err) {
        console.error("Error fetching project:", err);
        setError(true);
      }
    };

    getProject();
  }, [id]);

  if (error) {
    return (
      <main className="py-20 text-center text-red-400 text-xl">
        Case Study Not Found ❌
      </main>
    );
  }

  if (!project) {
    return (
      <main className="py-20 text-center text-white">
        Loading Case Study...
      </main>
    );
  }

  return (
    <main className="overflow-x-hidden py-5 bg-[#0B0D19]">
      <Hero_CaseStudy project={project} />
    </main>
  );
};

export default memo(CaseStudy);