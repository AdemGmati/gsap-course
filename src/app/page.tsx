"use client";

import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap"
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <div className="h-dvh bg-black"></div>
    </main>
  )
}

export default Home