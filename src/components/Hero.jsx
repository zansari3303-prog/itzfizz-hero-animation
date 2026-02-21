import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ==============================
         1️⃣ INITIAL LOAD ANIMATION
      ============================== */

      const introTimeline = gsap.timeline();

      introTimeline.from(".letter", {
        y: 60,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power3.out",
      });

      introTimeline.from(
        ".stat",
        {
          y: 40,
          opacity: 0,
          stagger: 0.2,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.4",
      );

      /* ==============================
         2️⃣ SCROLL BASED ANIMATION
      ============================== */

      gsap.to(".car", {
        x: 900,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2500",
          scrub: 1.5,
          pin: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const text = "WELCOME ITZFIZZ";

  return (
    <section
      ref={containerRef}
      className="h-screen relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black"
    >
      {/* Headline */}
      <h1 className="flex text-white text-5xl md:text-7xl font-bold tracking-[0.3em] mb-10 z-20">
        {text.split("").map((letter, index) => (
          <span key={index} className="letter inline-block">
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </h1>

      {/* Stats */}
      <div className="flex gap-10 z-20">
        <div className="stat text-center text-white">
          <h2 className="text-3xl font-bold">120%</h2>
          <p className="text-sm text-gray-400">Growth</p>
        </div>

        <div className="stat text-center text-white">
          <h2 className="text-3xl font-bold">98%</h2>
          <p className="text-sm text-gray-400">Client Satisfaction</p>
        </div>

        <div className="stat text-center text-white">
          <h2 className="text-3xl font-bold">3x</h2>
          <p className="text-sm text-gray-400">Faster Delivery</p>
        </div>
      </div>

      {/* Glow */}
      <div className="absolute bottom-16 w-60 h-6 bg-white/10 blur-2xl rounded-full"></div>

      {/* Car */}
      <img
        src="https://pngimg.com/d/ferrari_PNG10680.png"
        alt="car"
        className="car absolute bottom-20 left-0 w-[450px] md:w-[650px] z-10"
      />
    </section>
  );
}

export default Hero;
