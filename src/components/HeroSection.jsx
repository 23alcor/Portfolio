import { ArrowDown } from "lucide-react"

export const HeroSection = () => {
  return (
  <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32">
    <div className="w-full max-w-[100rem] mx-auto grid items-center gap-10 lg:grid-cols-[1.8fr_1fr] lg:gap-12 text-left z-10">
      <h1 className="text-[clamp(2.75rem,17vw,10rem)] lg:text-[clamp(6rem,11vw,12rem)] font-bold tracking-tight leading-[0.9]">
        <span className="block text-[1.4em] xl:text-[1em]">
          <span className="xl:hidden">RALPH</span>
          <span className="hidden xl:inline">RALPHAEL</span>
        </span>{" "}
        <span className="block w-fit text-gradient">ALCOBER</span>
      </h1>

      <div className="hero-introduction space-y-6">
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
        I'm a Computer Engineering senior and software developer who builds full-stack apps, data pipelines, and machine learning systems. Currently an Engineering Co-op at Con Edison and a published undergraduate researcher.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a href="#projects" className="cosmic-button text-center">
            View My Work
          </a>
          <a href="https://drive.google.com/file/d/1JOuJZjy3v5UeBL4XJ2SyaqhGz3ZqLhxP/view?usp=sharing" onClick={() => window.goatcounter && window.goatcounter.count({ path: "resume-download", title: "Resume download", event: true })} target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
            View Resume
          </a>
        </div>
      </div>
    </div>

    <div className="hero-scroll absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
      <span className="text-sm text-muted-foreground mb-2">Scroll</span>
      <ArrowDown/>
    </div>

  </section>)
}
