"use client";

import { useEffect } from "react";
import { ZenParticlesSection } from "@/components/Zenparticlessection";

export default function ZenParticlesPageClient() {
  useEffect(() => {
    document.body.classList.add("zen-particles-active");
    return () => document.body.classList.remove("zen-particles-active");
  }, []);

  return (
    <div className="w-full min-h-screen overflow-hidden">
      <ZenParticlesSection />
    </div>
  );
}
