import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import aquilaLogo from "@/assets/aquila-logo.jpg";

interface HeroProps { heroImage: string; desktopHeroImage: string }

const Hero = ({ heroImage, desktopHeroImage }: HeroProps) => {
  const [desktopLayout, setDesktopLayout] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const update = () => setDesktopLayout(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return <section className="relative flex min-h-[65vh] items-center overflow-hidden pt-24">
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <motion.div animate={desktopLayout ? { x: "0%" } : { x: ["-50%", "0%"] }} transition={desktopLayout ? { duration: 0 } : { duration: 94, ease: "linear", repeat: Infinity }} className="hero-panorama-track absolute inset-y-0 left-0 flex h-full w-[200%] origin-center scale-[1.12]">
        <picture className="contents">
          <source media="(min-width: 1024px) and (hover: hover) and (pointer: fine)" srcSet={desktopHeroImage} />
          <img src={heroImage} alt="" className="hero-panorama h-full w-1/2 flex-none object-cover opacity-80" />
        </picture>
        <picture className="contents">
          <source media="(min-width: 1024px) and (hover: hover) and (pointer: fine)" srcSet={desktopHeroImage} />
          <img src={heroImage} alt="" className="hero-panorama h-full w-1/2 flex-none object-cover opacity-80" />
        </picture>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/55 to-background" />
    </div>

    <div className="container relative z-10 mx-auto px-6 py-12 md:px-12 md:py-16">
      <motion.img src={aquilaLogo} alt="AQUILA eagle emblem drifting through the clouds" initial={{ opacity: 0, x: 40 }} animate={{ opacity: [0.1, 0.16, 0.12, 0.18, 0.1], x: [0, 14, 28, 10, 0], y: [0, -10, 4, -7, 0], rotate: [0, 1.2, -0.8, 0.7, 0] }} transition={{ duration: 18, ease: "easeInOut", repeat: Infinity, delay: 0.25 }} className="hidden" style={{ clipPath: "inset(0 0 30% 0)", WebkitMaskImage: "radial-gradient(ellipse 72% 72% at center, black 48%, transparent 100%)", maskImage: "radial-gradient(ellipse 72% 72% at center, black 48%, transparent 100%)" }} />
      <div className="max-w-4xl text-center xl:text-left">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur"><Sparkles className="h-4 w-4" /> Let&apos;s Soar Together™ · Aquila Project</motion.div>
        <h1 className="max-w-4xl font-display text-5xl font-bold leading-tight tracking-tight text-[#000814] md:text-7xl">Digital solutions for your organization.</h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#334155] md:text-xl xl:mx-0">Aquila provides website development, technology consulting, managed hosting and digital marketing for small businesses, large organizations, nonprofits, churches and government agencies. From a first website to a formal procurement project, we build around your requirements.</motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 xl:justify-start"><a href="#who-we-serve" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground">Find solutions for your organization <ArrowRight className="h-5 w-5" /></a><a href="/soar-as-you-go" className="rounded-full bg-amber-300 px-7 py-4 font-bold text-slate-950 shadow-lg hover:bg-amber-200">Soar As You Go Specials</a><a href="/government-contracting" className="rounded-full border border-primary/30 bg-background/70 px-7 py-4 font-semibold">Government &amp; RFPs</a></div>
      </div>
    </div>
  </section>;
};

export default Hero;
