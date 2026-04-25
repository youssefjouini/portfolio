import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  Send,
  Sparkles
} from "lucide-react";
import { BackgroundScene } from "@/components/background-scene";
import { MotionSection } from "@/components/motion-section";
import { Navbar } from "@/components/navbar";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  activities,
  certifications,
  contactCards,
  distinctions,
  education,
  experience,
  languages,
  profile,
  projects,
  sectionIcons,
  skills,
  socialLinks,
  stats
} from "@/data/portfolio";

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen overflow-hidden">
      <div className="mesh-overlay pointer-events-none fixed inset-0 opacity-35" />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ExperienceEducation />
      <Recognition />
      <Contact />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center pt-24">
      <BackgroundScene />
      <div className="section-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge className="mb-5 gap-2 border-violet-300/20 bg-violet-300/10 text-violet-100">
            <Sparkles className="h-3.5 w-3.5" />
            Portfolio IA & Full-Stack
          </Badge>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="block text-gradient">{profile.shortRole}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {profile.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            {profile.role} à ESPRIT, basé à {profile.location}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href={profile.cv} download>
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="#projects">
                Voir les projets
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/10 bg-white/6 p-4">
                <div className="text-2xl font-semibold text-white">{stat.value}</div>
                <div className="mt-1 text-xs leading-5 text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-8 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="glass relative rounded-lg p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-slate-900">
              <Image
                src={profile.avatar}
                alt="Avatar extrait du CV de Youssef Jouini"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Disponible pour stages</p>
                <p className="text-xs text-slate-400">IA appliquée, web, data & BI</p>
              </div>
              <span className="h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_24px_rgba(110,231,183,0.9)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const Icon = sectionIcons.about;

  return (
    <MotionSection id="about">
      <SectionHeading
        kicker="Profil"
        title="Un profil hybride: IA, produit logiciel et exécution terrain."
        description={profile.summary}
        icon={Icon}
      />
      <div className="grid gap-4 md:grid-cols-3">
        {contactCards.map((item) => (
          <Card key={item.label} className="p-5">
            <item.icon className="mb-4 h-5 w-5 text-cyan-200" />
            <p className="text-sm text-slate-400">{item.label}</p>
            <a href={item.href} className="mt-1 block text-sm font-medium text-white">
              {item.value}
            </a>
          </Card>
        ))}
      </div>
    </MotionSection>
  );
}

function Skills() {
  return (
    <MotionSection id="skills">
      <SectionHeading
        kicker="Compétences"
        title="Une stack orientée intelligence artificielle, data et interfaces utiles."
        description="Les compétences ci-dessous proviennent directement du CV et sont regroupées par familles pour une lecture recruteur rapide."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((group) => (
          <Card key={group.title}>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-cyan-300/12 text-cyan-200">
                <group.icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <Badge key={skill} className="border-white/10 bg-white/7 text-slate-200">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </MotionSection>
  );
}

function Projects() {
  return (
    <MotionSection id="projects">
      <SectionHeading
        kicker="Projets"
        title="Des projets complets: IA, accessibilité, BI, desktop et impact environnemental."
        description="Chaque carte reprend uniquement les éléments présents dans le CV."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title} className="group flex min-h-72 flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge>{project.badge}</Badge>
                <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
              </div>
              <span className="rounded-md border border-white/10 bg-white/7 px-3 py-1 text-sm text-slate-300">
                {project.year}
              </span>
            </div>
            <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-md bg-slate-950/60 px-2.5 py-1 text-xs text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </MotionSection>
  );
}

function ExperienceEducation() {
  return (
    <MotionSection id="experience" className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionHeading
          kicker="Expérience"
          title="Leadership technique en startup."
          icon={sectionIcons.experience}
        />
        {experience.map((item) => (
          <Card key={item.role}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                <p className="mt-1 text-sm text-cyan-100">{item.company}</p>
              </div>
              <Badge>{item.period}</Badge>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                  {point}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <div>
        <SectionHeading
          kicker="Formation"
          title="Parcours ingénieur à ESPRIT."
          icon={sectionIcons.education}
        />
        <div className="space-y-4">
          {education.map((item) => (
            <Card key={item.title}>
              <Badge>{item.period}</Badge>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.place}</p>
            </Card>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Recognition() {
  return (
    <MotionSection id="certifications">
      <SectionHeading
        kicker="Reconnaissance"
        title="Prix, hackathons, tutorat et certifications."
        icon={sectionIcons.awards}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <ListCard title="Distinctions" items={distinctions} />
        <ListCard title="Activités" items={activities} />
        <ListCard title="Certifications" items={certifications} />
      </div>
      <Card className="mt-4">
        <div className="mb-4 flex items-center gap-3">
          <sectionIcons.languages className="h-5 w-5 text-cyan-200" />
          <h3 className="text-lg font-semibold text-white">Langues</h3>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {languages.map((language) => (
            <div key={language.name} className="rounded-md bg-white/7 p-4">
              <p className="font-medium text-white">{language.name}</p>
              <p className="mt-1 text-sm text-slate-400">{language.level}</p>
            </div>
          ))}
        </div>
      </Card>
    </MotionSection>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Contact() {
  return (
    <MotionSection id="contact">
      <SectionHeading
        kicker="Contact"
        title="Prêt à discuter stage, alternance ou projet IA."
        description="Le formulaire ouvre un email prérempli côté navigateur, sans backend à maintenir pour une première version Vercel."
        icon={Mail}
      />
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <h3 className="text-lg font-semibold text-white">Coordonnées</h3>
          <div className="mt-6 space-y-4">
            {contactCards.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-md bg-white/7 p-4 transition hover:bg-white/12"
              >
                <item.icon className="h-5 w-5 text-cyan-200" />
                <span>
                  <span className="block text-xs text-slate-400">{item.label}</span>
                  <span className="text-sm font-medium text-white">{item.value}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="mt-6 grid gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-md border border-cyan-300/15 bg-cyan-300/8 p-4 text-sm transition hover:border-cyan-300/35 hover:bg-cyan-300/12"
              >
                <span className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-cyan-200" />
                  <span>
                    <span className="block text-xs text-slate-400">{item.label}</span>
                    <span className="font-medium text-white">{item.value}</span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>
            ))}
          </div>
        </Card>
        <Card>
          <form action={`mailto:${profile.email}`} method="post" encType="text/plain" className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Input name="name" placeholder="Nom" aria-label="Nom" />
              <Input name="email" type="email" placeholder="Email" aria-label="Email" />
            </div>
            <Input name="subject" placeholder="Sujet" aria-label="Sujet" />
            <Textarea name="message" placeholder="Message" aria-label="Message" />
            <Button type="submit" className="w-fit">
              <Send className="h-4 w-4" />
              Envoyer
            </Button>
          </form>
        </Card>
      </div>
    </MotionSection>
  );
}

function Footer() {
  return (
    <footer className="section-shell flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
      <p>© 2026 {profile.name}. Portfolio personnel.</p>
      <div className="flex gap-3">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
          LinkedIn <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a href={profile.portfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
          Portfolio <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-white">
          Email <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a href={profile.cv} download className="inline-flex items-center gap-2 hover:text-white">
          CV <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
