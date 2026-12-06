import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, Bot, Users, Cpu } from "lucide-react";
import conEdLogo from "../assets/coned_logo.png";
import ralphCustomsLogo from "../assets/ralph_customs_logo.png";

const workHistory = [
  {
    role: "Engineering Co-Op",
    org: "Consolidated Edison (Con Edison)",
    location: "New York, NY",
    period: "Aug 2025 – Present",
    logo: conEdLogo,
    projects: [
      {
        title: "SQL Data Pipeline Rewrite",
        image: "/projects/coned-sql-pipeline.svg",
        imageAlt: "Before: frozen data source. After: live SQL database with corrected record labels.",
      },
      {
        title: "Prototype Report Application",
        image: "/projects/coned-prototype-report.png",
        imageAlt: "Prototype report workstation with photo labels, report details, and PDF and Excel export controls",
      },
      {
        title: "Test Sheet Scanner (Applied Deep Learning)",
        image: "/projects/coned-test-sheet-scanner.png",
        imageAlt: "Test sheet scanner reviewing a handwritten transformer serial number and manufacturer",
      },
    ],
  },
  {
    role: "Summer Researcher — HPC & Parallel GPU Computing",
    org: "Manhattan University Research Group",
    location: "Riverdale, NY",
    period: "May 2025 – Present",
    icon: Cpu,
    points: [
      "Developing a predictive model that uses small-scale GPU profiling (8 GPUs) to forecast distributed training time at larger scales (up to 56 GPUs), achieving 16.4% mean error on architectures never seen during fitting.",
      "Collected 803 measurements across 10 neural network architectures on Bridges-2 (V100s), discovering that exposed communication exhibits two regimes with opposite compute dependence — and that node placement can inflate communication cost by 6.4×.",
      "Tools: PyTorch DDP, NCCL, Slurm, CUDA event timing. Funded under NSF ACCESS allocation CIS261096.",
    ],
  },
  {
    role: "Undergraduate Researcher, Machine Learning",
    org: "Manhattan University",
    location: "Riverdale, NY",
    period: "Feb 2025 – Present",
    icon: FlaskConical,
    points: [
      "Developed end-to-end data pipelines and model-training workflows for Industrial Control System (ICS) datasets using Python and PyTorch.",
      "Built scalable preprocessing pipelines with Python, NumPy, and pandas to clean, filter, and transform large ICS datasets for downstream model training.",
      "Led a team of undergraduate researchers under faculty mentorship, using Git for version control, to refine project design and produce a published research paper.",
    ],
  },
  {
    role: "Founder & Owner, Automotive Window Tinting",
    org: "Ralph Customs",
    location: "Yonkers, NY",
    period: "May 2023 – Aug 2025",
    logo: ralphCustomsLogo,
    logoFill: true,
    link: { href: "/ralph-customs/", label: "See the original website" },
    points: [
      "Founded and ran a mobile and drop-off window tinting business serving Westchester, NYC, and Long Island, installing Geoshield carbon and nano-ceramic films.",
      "Built and maintained the business website on Squarespace, with pricing by vehicle size and film type, tint-shade examples, a carbon-vs-ceramic FAQ, and an online quote request form.",
      "Handled quoting, scheduling, deposits, payments, and customer communication, and marketed the business on Instagram, TikTok, and Facebook.",
    ],
  },
];

const activities = [
  {
    role: "AI Team — NYSID CREATE Assistive Technology Competition",
    org: "Robotics Club, Manhattan University",
    location: "Riverdale, NY",
    icon: Bot,
    points: [
      "Developed a real-time AI system to help assist a disabled employee with dish-return workloads as part of the team's competition entry.",
    ],
  },
  {
    role: "Co-Founder",
    org: "Asian Student Association, Manhattan University",
    location: "Riverdale, NY",
    icon: Users,
    points: [
      "Co-founded a club open to students of any background to celebrate Asian culture and media.",
      "Managed communications with members through email, meetings, and event announcements.",
    ],
  },
];

const ExperienceCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="gradient-border p-6 md:p-8 card-hover text-left">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        <div
          className={`rounded-full flex items-center justify-center flex-shrink-0 ${
            item.logo
              ? `h-12 w-12 ${item.logoFill ? "overflow-hidden" : "bg-white"}`
              : "p-3 w-fit h-fit bg-primary/10"
          }`}
        >
          {item.logo ? (
            <img
              src={item.logo}
              alt={`${item.org} logo`}
              className={item.logoFill ? "h-full w-full object-cover" : "h-7 w-7 object-contain"}
            />
          ) : (
            <Icon className="h-6 w-6 text-primary" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
            <h3 className="text-xl font-semibold">{item.role}</h3>
            {item.period && (
              <span className="text-sm text-muted-foreground">{item.period}</span>
            )}
          </div>
          <p className="text-primary font-medium">
            {item.org}{" "}
            <span className="text-muted-foreground font-normal">· {item.location}</span>
          </p>
          {item.projects ? (
            <div className="mt-6 space-y-4">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Deployed Projects
              </h4>
              <div className="grid gap-4 md:grid-cols-3">
                {item.projects.map((project) => (
                  <article key={project.title} className="flex min-h-36 flex-col overflow-hidden rounded-lg border border-border bg-secondary/60">
                    {project.image && (
                      <img src={project.image} alt={project.imageAlt} loading="lazy" className="aspect-[16/10] w-full border-b border-border object-cover object-top" />
                    )}
                    <h4 className="mt-auto p-5 text-lg font-semibold leading-snug">{project.title}</h4>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <ul className="mt-4 space-y-2">
              {item.points.map((point, i) => (
                <li key={i} className="flex gap-2 text-muted-foreground">
                  <span className="text-primary mt-1">▹</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
          {item.link && (
            <Link
              to={item.link.href}
              className="mt-5 inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              {item.link.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Work <span className="text-primary">Experience</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Where I'm applying software, data, and machine learning to real engineering problems.
        </p>

        <div className="space-y-8">
          {workHistory.map((item, key) => (
            <ExperienceCard key={key} item={item} />
          ))}
        </div>

        <h3 className="text-2xl md:text-3xl font-bold mt-16 mb-8 text-center">
          Leadership & <span className="text-primary">Activities</span>
        </h3>

        <div className="space-y-8">
          {activities.map((item, key) => (
            <ExperienceCard key={key} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
