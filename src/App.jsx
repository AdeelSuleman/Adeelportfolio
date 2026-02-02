import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useEffect, useState, lazy, Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import AppLoader from "./Loader/AppLoader";

// ✅ Lazy load layouts - only load when route is accessed
const AppLayout = lazy(() => import("./Layout/AppLayout"));

// ✅ Router with lazy-loaded pages
const createLazyRouter = () =>
  createBrowserRouter([
    { path: "/", element: <Suspense fallback={null}><AppLayout /></Suspense> },
    { path: "/projects", element: <Suspense fallback={null}><AppLayout /></Suspense> },
    // { path: "/case-study/:id", element: <Suspense fallback={null}><AppLayout /></Suspense> }
  ]);

function App() {
  const [loading, setLoading] = useState(true);
  const [router] = useState(() => createLazyRouter());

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

      {/* ✅ Lazy load router */}
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
      <Analytics />
    </>
  );
}

export default App;
