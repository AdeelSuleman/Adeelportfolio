import "../src/index.css";
import "../src/Loader/AppLoader.css";
import ClientLayoutWrapper from "../src/Layout/ClientLayoutWrapper";

export const metadata = {
  metadataBase: new URL("https://adeelsuleman.vercel.app"),
  title: {
    default: "Adeel Suleman | Front-End Developer & CRM Expert",
    template: "%s | Adeel Suleman",
  },
  description: "Adeel Suleman — Front-End Developer specializing in React.js, Next.js, Tailwind CSS, Three.js, and GoHighLevel CRM. Building fast, responsive, and visually stunning web experiences.",
  keywords: ["Adeel Suleman", "Front-End Developer", "React Developer", "GoHighLevel", "CRM Developer", "Next.js", "Tailwind CSS", "Web Developer Pakistan", "3D Portfolio"],
  authors: [{ name: "Adeel Suleman", url: "https://adeelsuleman.vercel.app" }],
  creator: "Adeel Suleman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://adeelsuleman.vercel.app",
    siteName: "Adeel Suleman Portfolio",
    title: "Adeel Suleman | Front-End Developer & CRM Expert",
    description: "Front-End Developer specializing in React.js, Next.js, Tailwind CSS, and GoHighLevel CRM. View my 3D portfolio.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Adeel Suleman Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adeel Suleman | Front-End Developer",
    description: "Front-End Developer specializing in React.js, Next.js, Tailwind CSS, and GoHighLevel CRM.",
    images: ["/og-image.png"],
    creator: "@adeelsuleman",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: [{ url: "/favicon.webp", type: "image/webp" }],
    apple: "/favicon.webp",
    shortcut: "/favicon.webp",
  },
  verification: { google: "" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* DNS prefetch for faster font resolution */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* Preload the 3D model so it's ready before the canvas mounts */}
        <link rel="preload" href="/desktop_pc/scene.gltf" as="fetch" crossOrigin="anonymous" />
        <link rel="preload" href="/desktop_pc/scene.bin" as="fetch" crossOrigin="anonymous" />
      </head>
      <body style={{ fontFamily: "'Poppins', system-ui, sans-serif", backgroundColor: "#0B0D19" }}>
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
