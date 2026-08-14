"use client";

import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap"
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Cocktails from "@/components/Cocktails"
import About from "@/components/About"
import Art from "@/components/Art"

gsap.registerPlugin(ScrollTrigger, SplitText);

const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />
      <About />
      <Art />
    </main>
  )
}

export default Home