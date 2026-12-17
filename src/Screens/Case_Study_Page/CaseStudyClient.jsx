"use client";

import dynamic from "next/dynamic";

const CaseStudy = dynamic(() => import("./CaseStudy"), { ssr: false });

export default function CaseStudyClient({ params }) {
  return <CaseStudy params={params} />;
}
