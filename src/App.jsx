import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "./components/Header";
import Hero from "./components/Hero";
import CustomCursor from "./components/CustomCursor";
import About from "./components/About";
import Project from "./components/Project";
import { Contact } from "./components/Contact";
import Footer from "./components/Footer";
//import Progress from "./components/Progress";
export default function App() {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    ScrollTrigger.refresh()

    return() => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <>
      <Header />
      <Hero />
      <CustomCursor />
      <About />
      <Project />
      <Contact />
      <Footer />
      
    </>
  )
}