"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const sectionRef = useRef<HTMLDivElement>(null);

  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    const section = sectionRef.current;

    if (!video || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.6,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 lg:py-32 bg-[#040816]">
  <div className="mx-auto max-w-6xl px-6">

    <div className="text-center mb-12">
      <p className="text-emerald-400 uppercase tracking-[4px] text-sm font-semibold">
        Experience
      </p>

      <h2 className="mt-4 text-5xl md:text-6xl font-black">
        See your impact
        <span className="text-emerald-400"> come alive.</span>
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-slate-400 text-lg leading-8">
        Sustainability isn't numbers. It's a living world that evolves with every decision.
      </p>
    </div>

    <div className="overflow-hidden rounded-[36px] border border-white/10 shadow-2xl">
      <video
        className="aspect-video w-full object-cover"
        autoPlay
        muted={false}
        loop
        playsInline
        controls
      >
        <source src="/videos/climate-story.mp4" type="video/mp4" />
      </video>
    </div>

  </div>
</section>
  );
}