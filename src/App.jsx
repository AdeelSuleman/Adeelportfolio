import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./Layout/AppLayout";
import { useEffect, useState, useMemo } from "react";
import AppLoader from "./Loader/AppLoader";

function App() {
  const [loading, setLoading] = useState(true);

  // ✅ Router memoized (IMPORTANT for performance)
  const router = useMemo(
    () =>
      createBrowserRouter([
        { path: "/", element: <AppLayout /> },
        {path:"/projects", element:<AppLayout/>}
      ]),
    []
  );

  useEffect(() => {
    // 🔒 Lock scroll
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "auto";
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []); // ✅ runs only once

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] bg-black transition-opacity duration-500">
          <AppLoader />
        </div>
      )}

      {/* ✅ Always render app (good for LCP & SEO) */}
      <RouterProvider router={router} />
    </>
  );
}

export default App;
