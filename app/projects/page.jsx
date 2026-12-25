import PortfolioClient from "../../src/Screens/PorfolioPage/PortfolioClient";

export const metadata = {
  title: "Projects",
  description: "Browse Adeel Suleman's portfolio of web development projects — React.js, GoHighLevel, WordPress, and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <head>
        {/* Preconnect to image CDN for faster project image loading */}
        <link rel="preconnect" href="https://i.ibb.co" />
        <link rel="dns-prefetch" href="https://i.ibb.co" />
      </head>
      <PortfolioClient />
    </>
  );
}
