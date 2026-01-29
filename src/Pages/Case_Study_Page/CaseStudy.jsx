import React, { useEffect, useState } from "react";

const PROJECT_URL = "https://adeelsuleman.vercel.app"; // yahan apni live site ka URL rakh len

const metrics = [
  {
    label: "How has your project helped the client?",
    value: "50%",
    helper: "Increase in qualified leads in 3 months",
  },
  {
    label: "Key Metric 2",
    value: "1500",
    helper: "New visitors per month from organic search",
  },
  {
    label: "Key Metric 3",
    value: "$900",
    helper: "Average monthly saving in ad spend",
  },
  {
    label: "Key Metric 4",
    value: "45",
    helper: "Additional demo requests every month",
  },
];

// NOTE:
// Neeche jo co‑ordinates diye hue hain woh aapke diye hue
// 4‑devices wale PNG ke hisaab se tune kiye gaye hain.
// Img ko `public/case-study-devices.png` me rakhein.
const deviceFrames = [
  {
    name: "Phone",
    left: "6%",
    top: "50%",
    width: "6%",
    height: "38%",
  },
  {
    name: "Tablet",
    left: "15%",
    top: "39%",
    width: "13%",
    height: "47%",
  },
  {
    name: "Desktop",
    left: "28%",
    top: "6%",
    width: "37%",
    height: "68%",
  },
  {
    name: "Laptop",
    left: "58%",
    top: "43%",
    width: "28%",
    height: "44%",
  },
];

const CaseStudy = () => {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    // NOTE: agar aap kisi specific page ka preview dikhana chahen
    // to upar PROJECT_URL ko directly us page pe point kar dein.
    setPreviewUrl(PROJECT_URL);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Top section - heading + client info */}
        <header className="grid gap-10 lg:grid-cols-[1.6fr,1.1fr] items-start">
          {/* Left: overview */}
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-sky-400 mb-3">
              Case Study
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Redesigning a multi‑device experience for{" "}
              <span className="text-sky-400">Client Name</span>
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl">
              Case studies should speak to your target client. Yeh page ek
              aisi story highlight karta hai jo aapke ideal client ko dikhata
              hai ke aapki services ne unki problem kaise solve ki, unka goal
              kaise meet kiya aur measurable business impact kaise create hua.
            </p>
            <p className="mt-4 text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl">
              Neeche aapko high‑level overview, clear metrics aur multi‑device
              live preview milta hai jo client presentation ke liye perfect
              hota hai.
            </p>
          </div>

          {/* Right: client card */}
          <aside className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl shadow-sky-950/40">
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-50">
                  Client Name
                </h2>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mt-1">
                  Industry · Location
                </p>
              </div>

              <div className="text-sm text-slate-300 space-y-2">
                <p className="font-semibold text-slate-100">Company Bio</p>
                <p className="leading-relaxed">
                  Short description of the client and its product. Agar
                  multiple divisions/products hain to yahan sirf us division ka
                  zikr karein jiske liye aapne kaam kiya.
                </p>
              </div>

              <div className="border-l-2 border-sky-500/70 pl-4 py-2 space-y-2 mt-2">
                <p className="text-sm md:text-base text-slate-100 italic">
                  &quot;Catchy quote from the client highlighting how valuable
                  your service was to them.&quot;
                </p>
                <div className="text-xs text-slate-400">
                  <p className="font-medium">Happy Customer</p>
                  <p>Vice President, Sales</p>
                  <p className="text-sky-400/80 mt-1">Client name</p>
                </div>
              </div>
            </div>
          </aside>
        </header>

        {/* Metrics bar */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-3xl px-4 py-6 md:px-8 md:py-7 lg:px-10 lg:py-8 shadow-[0_20px_80px_rgba(15,23,42,0.8)]">
          <div className="grid gap-6 md:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="space-y-2 border-slate-800/80 md:border-l md:first:border-l-0 md:pl-6 md:first:pl-0"
              >
                <p className="text-[11px] md:text-xs uppercase tracking-[0.18em] text-slate-400">
                  {metric.label}
                </p>
                <p className="text-2xl md:text-3xl font-semibold text-sky-400">
                  {metric.value}
                </p>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  {metric.helper}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Devices live preview (same layout as screenshot) */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 md:p-8 lg:p-10 shadow-[0_24px_80px_rgba(15,23,42,0.95)]">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-slate-50">
                Live multi‑device preview
              </h2>
              <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-md">
                Neeche 4 different breakpoints par aapki live site ka preview
                dikha hua hai: desktop, laptop, tablet aur mobile.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Preview
            </span>
          </div>

          <div className="w-full max-w-5xl mx-auto">
            {/* Aspect ratio wrapper taake image + frames responsive rahein */}
            <div className="relative w-full pt-[40%] md:pt-[36%] lg:pt-[32%]">
              {/* Background image: aapka 4 devices wala screenshot */}
              <img
                src="/case-study-devices.png"
                alt="Multi device mockup"
                className="absolute inset-0 h-full w-full object-contain pointer-events-none select-none"
              />

              {/* Har device ki screen par live iframe */}
              {previewUrl &&
                deviceFrames.map((frame) => (
                  <div
                    key={frame.name}
                    className="absolute overflow-hidden rounded-[8px] md:rounded-[10px] lg:rounded-[12px] border border-black/60 bg-black shadow-[0_0_0_1px_rgba(15,23,42,0.9)]"
                    style={{
                      left: frame.left,
                      top: frame.top,
                      width: frame.width,
                      height: frame.height,
                    }}
                  >
                    <iframe
                      src={previewUrl}
                      title={`${frame.name} preview`}
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                  </div>
                ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CaseStudy;