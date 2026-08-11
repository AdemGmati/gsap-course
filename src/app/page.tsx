"use client";

import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap"
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Home = () => {
  return (
    <div className="flex-center h-screen">
      <h1 className="text-3xl text-indigo-300">Hello World</h1>
    </div>
  )
}

export default Home