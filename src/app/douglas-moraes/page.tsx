"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { 
  Briefcase, 
  Code, 
  GraduationCap, 
  Languages, 
  Mail, 
  Globe, 
  Phone, 
  User,
  ExternalLink,
  Download,
  Github,
  Twitter,
  Linkedin,
  Cpu,
  Sparkles,
  Terminal,
  Rocket,
  Gamepad2,
  Wallet,
  Coffee,
  Lock,
  X,
  Copy,
  Check,
  Trophy,
  Crown
} from "lucide-react"
import Image from "next/image"

import { translations, Language } from "./translations"

export default function ResumePage() {
  const [lang, setLang] = useState<Language>('pt')
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isGpgOpen, setIsGpgOpen] = useState(false)
  const { resolvedTheme } = useTheme()
  const t = translations[lang]

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-green-500/30 pb-0 transition-colors duration-300">
      
      {/* === STICKY HEADER === */}
      <div 
        className={`fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200 dark:border-green-500/20 transition-all duration-300 ${
          isScrolled ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
         <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
           <h3 
               className="text-base font-bold text-neutral-900 dark:text-white cursor-pointer select-none"
               onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
               Douglas <span className="text-green-600 dark:text-green-500">Moraes</span>
            </h3>

             {/* Desktop Navigation */}
             <nav className="hidden md:flex items-center gap-8">
               {[
                 { label: t.nav.about, id: "about" },
                 { label: t.nav.projects, id: "projects" },
                 { label: t.nav.experience, id: "experience" },
               ].map((link) => (
                 <button
                   key={link.id}
                   onClick={() => {
                     const el = document.getElementById(link.id);
                     if (el) {
                       const offset = 80; // height of sticky header + padding
                       const elementPosition = el.getBoundingClientRect().top + window.scrollY;
                       const offsetPosition = elementPosition - offset;
                       window.scrollTo({
                         top: offsetPosition,
                         behavior: "smooth"
                       });
                     }
                   }}
                   className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500 transition-colors cursor-pointer"

                 >
                   {link.label}
                 </button>
               ))}
             </nav>

             <div className="flex gap-4 items-center">
               <div className="flex gap-2">
                 {(['pt', 'en', 'es'] as const).map((l) => (
                   <button
                     key={l}
                     onClick={() => setLang(l)}
                     className={`text-xs font-mono uppercase px-2 py-1 rounded transition-colors ${
                       lang === l ? 'bg-green-600 dark:bg-green-500 text-white dark:text-neutral-950 font-bold cursor-default' : 'text-neutral-500 hover:text-green-600 dark:hover:text-green-500 cursor-pointer'

                     }`}
                   >
                     {l}
                   </button>
                 ))}
               </div>
               <div className="pl-4 border-l border-neutral-200 dark:border-neutral-800">
                  <ThemeToggle />
               </div>
            </div>
         </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-12 pb-6 lg:pt-20 lg:pb-0">
        {/* Language Switcher (Static) */}
        <div className="absolute top-6 right-6 flex gap-4 items-center">
           <div className="flex gap-2">
             {(['pt', 'en', 'es'] as const).map((l) => (
               <button
                 key={l}
                 onClick={() => setLang(l)}
                 className={`text-xs font-mono uppercase px-2 py-1 rounded transition-colors ${
                   lang === l ? 'bg-green-600 dark:bg-green-500 text-white dark:text-neutral-950 font-bold' : 'text-neutral-500 hover:text-green-600 dark:hover:text-green-500'
                 }`}
               >
                 {l}
               </button>
             ))}
           </div>
           <div className="pl-4 border-l border-neutral-200 dark:border-neutral-800">
              <ThemeToggle />
           </div>
        </div>

        {/* === HEADER SECTION === */}
        <header className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          
          {/* Intro & Socials */}
          <div className="lg:col-span-2 flex flex-col justify-center space-y-6">
            <div>
              <h2 className="text-green-600 dark:text-green-500 font-mono mb-4 text-sm tracking-wider uppercase">Software Engineer</h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6">
                Hi, I'm <br/>
                <span className="text-neutral-500 dark:text-neutral-400">Douglas Moraes.</span>
              </h1>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                 {t.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
               <a href="/douglas-moraes.pdf" download target="_blank" rel="noopener noreferrer">
                 <Button 
                  className="rounded-full border border-green-600 dark:border-green-500 text-green-600 dark:text-green-500 hover:bg-green-600/10 dark:hover:bg-green-500/10 hover:text-green-700 dark:hover:text-green-400 px-8 py-6 text-lg"
                  variant="outline"
                >
                  {t.downloadCv} <Download className="ml-2 h-5 w-5" />
                </Button>
               </a>
              <div className="flex items-center gap-4 ml-4">
                 <a href="https://x.com/douglas4t" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                    <Twitter className="h-6 w-6" />
                 </a>
                 <a href="https://github.com/tiquinhonew" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                    <Github className="h-6 w-6" />
                 </a>
                 <a href="https://www.linkedin.com/in/douglasam" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                    <Linkedin className="h-6 w-6" />
                 </a>
                 <a href="https://stackoverflow.com/users/6432913/douglas-moraes" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                    <StackOverflowIcon className="h-6 w-6" />
                 </a>
                 <a href="https://www.credly.com/users/douglasam" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors">
                    <CredlyIcon className="h-6 w-6" />
                 </a>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative aspect-square lg:aspect-auto lg:h-full w-full max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/50 shadow-[0_0_40px_-10px_rgba(22,163,74,0.5)] dark:shadow-[0_0_60px_-15px_rgba(34,197,94,0.6)] ring-1 ring-green-500/30 dark:ring-green-400/30 backdrop-blur-sm">
             <Image 
               src={mounted && resolvedTheme === 'dark' ? "/profile.png" : "/profile-light.png"} 
               alt="Douglas Moraes" 
               fill 
               className="object-cover"
               priority
             />
             {/* Inner subtle glow to blend edges */}
             <div className="absolute inset-0 ring-inset ring-1 ring-white/10 dark:ring-white/5 rounded-2xl pointer-events-none" />
          </div>
        </header>


        {/* === MAIN CONTENT GRID === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- LEFT COLUMN (Content) --- */}
          <div className="lg:col-span-8">

            <NeonSeparator />
            
            {/* ABOUT */}
            <section id="about" className="scroll-mt-24 mb-14">
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1 flex items-center gap-3">
                <User className="h-6 w-6 text-green-600 dark:text-green-500" /> {t.sections.about}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 uppercase tracking-widest font-mono mb-6 ml-9 -mt-1">
                {t.subtitles.about}
              </p>
              <div className="prose prose-neutral dark:prose-invert max-w-none text-neutral-600 dark:text-neutral-400 space-y-4">
                {t.aboutText.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            <NeonSeparator />

            {/* PROJECTS */}
            <section id="projects" className="scroll-mt-24 mb-14">
                 <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1 flex items-center gap-3">
                <Rocket className="h-6 w-6 text-green-600 dark:text-green-500" /> {t.sections.projects}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 uppercase tracking-widest font-mono mb-8 ml-9 -mt-1">
                {t.subtitles.projects}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProjectCard 
                  title="Coup Online"
                  category={t.projects.coupCategory}
                  image="/projects/coup-online.jpg"
                  href="https://coup.ojuara.tech/"
                  description={t.projects.coup}
                  icon={Crown}
                />
                <ProjectCard 
                  title="Rachão Pro"
                  category={t.projects.rachaoCategory}
                  image="/projects/rachao-pro.gif"
                  href="https://rachao.pro/"
                  description={t.projects.rachao}
                  icon={Trophy}
                />
                <ProjectCard 
                  title="Impostor Game"
                  category={t.projects.impostorCategory}
                  image="/projects/impostor-game.gif"
                  href="https://impostor-game.app.ojuara.tech/"
                  description={t.projects.impostor}
                  icon={Gamepad2}
                />
                <ProjectCard 
                  title="FinFamily"
                  category={t.projects.finfamilyCategory}
                  image="/projects/finances-app.gif"
                  href="https://finances.app.ojuara.tech/"
                  description={t.projects.finfamily}
                  icon={Wallet}
                />
                 <ProjectCard 
                  title="Be The Hero"
                  category="Fullstack JS"
                  description={t.projects.bethehero}
                  image="/projects/bethehero-logo.svg"
                  href="https://github.com/tiquinhonew/backend-BeTheHero"
                  imageFit="contain"
                  iconFit="contain"
                />
                <ProjectCard 
                  title="AlgaFood API"
                  category="Java Spring Boot"
                  description={t.projects.algafood}
                  image="/projects/algafood-logo.png"
                  href="https://github.com/tiquinhonew/algafood-api"
                  imageFit="contain"
                  icon={Coffee}
                />
              </div>
            </section>

            <NeonSeparator />

             {/* EXPERIENCE */}
            <section id="experience" className="space-y-8 scroll-mt-24">
              <div className="mb-6">
                 <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1 flex items-center gap-3">
                   <Briefcase className="h-6 w-6 text-green-600 dark:text-green-500" /> {t.sections.experience}
                 </h3>
                 <p className="text-xs text-neutral-500 dark:text-neutral-500 uppercase tracking-widest font-mono ml-9 -mt-1">
                   {t.subtitles.experience}
                 </p>
              </div>
              
              <div className="border-l border-neutral-200 dark:border-neutral-800 ml-3 space-y-12">
                {t.experience.map((exp: any, index: number) => (
                  <ExperienceItem 
                    key={index}
                    role={exp.role}
                    company={exp.company}
                    date={exp.date}
                    duration={exp.duration}
                    current={index === 0}
                  >
                    {exp.desc}
                  </ExperienceItem>
                ))}
              </div>
            </section>

          </div>


          {/* --- RIGHT COLUMN (Sidebar) --- */}
          <div className="lg:col-span-4">
            
            {/* SKILLS */}
            <div className="mb-8">
              <NeonSeparator />
              <SidebarBox title={t.sections.techStack} icon={Terminal}>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Java", "Spring Boot", "AWS", "Kafka",
                    "Microservices", "Python", "Javascript",
                    "PostgreSQL", "MongoDB", "Kubernetes",
                    "Docker", "CI/CD", "React", "Node.js"
                  ].map(tech => (
                    <span key={tech} className="text-sm font-mono text-green-700 dark:text-green-500 bg-green-100 dark:bg-green-500/5 px-2 py-1 rounded">
                      #{tech}
                    </span>
                  ))}
                </div>
              </SidebarBox>
            </div>

            <NeonSeparator />

            {/* SOFT SKILLS */}
            <div className="mb-8">
              <SidebarBox title={t.sections.softSkills} subtitle={t.subtitles.softSkills} icon={Sparkles}>
                <div className="flex flex-wrap gap-2">
                  {(t.softSkills || []).map((skill: string) => (
                    <span key={skill} className="text-sm font-mono text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-500/10 px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </SidebarBox>
            </div>

            <NeonSeparator />

            {/* EDUCATION */}
            <div className="mb-8">
              <SidebarBox title={t.sections.education} subtitle={t.subtitles.education} icon={GraduationCap}>
                <div className="space-y-6">
                  {t.education.map((edu: any, index: number) => (
                    <div key={index}>
                      <h4 className="text-neutral-900 dark:text-white font-medium">{edu.degree}</h4>
                      <p className="text-sm text-neutral-500 mt-1">{edu.school} • {edu.date}</p>
                    </div>
                  ))}
                </div>
              </SidebarBox>
            </div>

            <NeonSeparator />

             {/* LANGUAGES */}
             <div className="mb-8">
              <SidebarBox title={t.sections.languages} subtitle={t.subtitles.languages} icon={Languages}>
                  <div className="space-y-4">
                    {(t.languagesList as any[]).map((lang, i) => (
                      <LanguageItem key={i} name={lang.name} score={lang.score} />
                    ))}
                  </div>
              </SidebarBox>
             </div>

             <NeonSeparator />

              {/* CONTACT MINI */}
              <SidebarBox title={t.sections.contact} subtitle={t.subtitles.contact} icon={Mail}>
                 <div className="space-y-4 text-sm">
                   <a href="https://ojuara.tech" className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500 w-fit">
                     <Globe className="h-4 w-4" /> ojuara.tech
                   </a>
                    <a href="mailto:douglas@ojuara.tech" className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500 w-fit">
                     <Mail className="h-4 w-4" /> douglas@ojuara.tech
                   </a>
                    <a href="tel:+5511980622554" className="group flex items-center gap-3 text-neutral-500 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500 transition-all w-fit">
                     <Phone className="h-4 w-4" /> 
                     <span className="block group-hover:hidden">(11) 98062-xxxx</span>
                     <span className="hidden group-hover:block">(11) 98062-2554</span>
                   </a>

                   <button 
                    onClick={() => setIsGpgOpen(true)}
                    className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500 transition-colors text-left w-fit cursor-pointer focus:outline-none"
                   >
                     <Lock className="h-4 w-4" /> 
                     <span>{t.gpg.button}</span>
                   </button>
                 </div>
              </SidebarBox>

              <GpgModal isOpen={isGpgOpen} onClose={() => setIsGpgOpen(false)} t={t} />
           
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 py-10 w-full">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-center gap-1 text-sm text-neutral-500 text-center">
          <p>© {new Date().getFullYear()} <a href="https://ojuara.tech/" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 dark:hover:text-green-500 transition-colors font-medium">Ojuara Tech</a>. All rights reserved.</p>
          <p className="text-green-600 dark:text-green-500/80 font-mono text-xs">{t.footer}</p>
        </div>
      </footer>
    </div>
  )
}

// --- SUB COMPONENTS ---

function NeonSeparator() {
  return (
    <div className="h-px w-full bg-gradient-to-r from-transparent via-green-500/30 to-transparent my-10 relative">
      <div className="absolute top-0 left-1/4 right-1/4 h-full bg-gradient-to-r from-transparent via-green-400/50 to-transparent shadow-[0_0_15px_rgba(34,197,94,0.5)] blur-[1px]" />
    </div>
  )
}

function SidebarBox({ title, subtitle, icon: Icon, children }: { title: string, subtitle?: string, icon?: React.ElementType, children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 shadow-sm dark:shadow-none">
      <div className="mb-6">
        <h4 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2 mb-0 leading-none">
           {Icon ? <Icon className="h-5 w-5 text-green-600 dark:text-green-500" /> : <span className="w-1 h-5 bg-green-600 dark:bg-green-500 rounded-full inline-block" />}
           {title}
        </h4>
        {subtitle && <p className="text-[10px] text-neutral-500 dark:text-neutral-500 uppercase tracking-widest font-mono ml-7 mt-1">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}

function ExperienceItem({ role, company, date, duration, children, current }: any) {
  return (
    <div className="relative pl-8 group">
       {/* Hover Line Highlight with Neon Glow */}
       <div className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-green-600 dark:bg-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(22,163,74,0.6)] dark:shadow-[0_0_20px_rgba(34,197,94,0.8)]" />
       
       {/* Dot */}
       <div className="absolute left-[-5px] top-2 h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-800 group-hover:bg-green-600 dark:group-hover:bg-green-500 transition-colors z-10" />

       <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
         <h4 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-500 transition-colors">{company}</h4>
         <div className="flex flex-col items-end sm:items-end">
           <span className={`font-mono text-sm ${current ? 'text-green-600 dark:text-green-500' : 'text-neutral-500 group-hover:text-green-600/70 dark:group-hover:text-green-500/70 transition-colors'}`}>{date}</span>
           {duration && <span className="text-xs text-neutral-400 dark:text-neutral-500 font-mono">({duration})</span>}
         </div>
       </div>
       <div className="text-green-700 dark:text-green-500/80 font-medium mb-3">{role}</div>
       <div className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
         {Array.isArray(children) ? (
            <ul className="space-y-1">
              {children.map((item: string, i: number) => (
                <li key={i} className="flex gap-2">
                  <span className="text-green-600 dark:text-green-500 select-none text-[10px] mt-[5px]">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
         ) : children}
       </div>
    </div>
  )
}

function ProjectCard({ title, category, image, hoverImage, href, description, imageFit = "cover", icon: Icon = Code }: any) {
  const Content = (
    <Card className="h-full bg-white dark:bg-neutral-900/30 border-neutral-200 dark:border-neutral-800 hover:border-green-500/50 transition-colors group overflow-hidden flex flex-col shadow-sm dark:shadow-none">
       {image ? (
         <div className="relative h-48 w-full bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
            {/* Static Image */}
            <Image 
              src={image} 
              alt={title} 
              fill 
              unoptimized={typeof image === "string" && image.endsWith(".gif")}
              className={`transition-transform duration-500 group-hover:scale-110 ${
                imageFit === "contain" ? "object-contain p-6" : "object-cover"
              }`}
            />
            
            {/* Hover GIF */}
            {hoverImage && (
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-white dark:bg-neutral-950">
                <Image 
                  src={hoverImage} 
                  alt={`${title} preview`} 
                  fill 
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}

            {/* Badge Overlay */}
            <div className="absolute top-3 right-3 bg-white/90 dark:bg-neutral-900/80 backdrop-blur-sm border border-neutral-200 dark:border-neutral-700 p-2 rounded-lg text-green-600 dark:text-green-500 shadow-lg group-hover:bg-green-500 group-hover:text-black transition-colors duration-300 z-20">
               <Icon className="h-5 w-5" />
            </div>
         </div>
       ) : (
          <div className="h-32 w-full bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-400 dark:text-neutral-700">
            <Code className="h-10 w-10" />
          </div>
       )}
       <CardContent className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
             <div>
                <span className="text-xs font-mono text-green-600 dark:text-green-500 mb-1 block">{category}</span>
                <h4 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">{title}</h4>
             </div>
             {href && <ExternalLink className="h-4 w-4 text-neutral-400 dark:text-neutral-600 group-hover:text-green-500" />}
          </div>
          {description && <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">{description}</p>}
       </CardContent>
    </Card>
  )

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">{Content}</a>
  }
  return <div className="block h-full">{Content}</div>
}

function LanguageItem({ name, score }: { name: string, score: number }) {
  // Create an array of 10 items
  const bars = Array.from({ length: 10 }, (_, i) => i + 1)
  
  return (
    <div className="mb-2">
      <div className="flex justify-between items-baseline mb-1">
         <span className="text-sm font-medium text-neutral-900 dark:text-neutral-200">{name}</span>
      </div>
      <div className="flex gap-1 h-2">
        {bars.map((bar) => {
          let className = "flex-1 rounded-sm transition-all duration-500 "
          
          if (score >= bar) {
            // Full bar
             className += "bg-green-600 dark:bg-green-500"
          } else if (score > bar - 1) {
             // Half bar (visualized as opacity or partial fill style if we wanted, but sticking to opacity for simplicity or a lighter shade)
             className += "bg-green-600/50 dark:bg-green-500/50"
          } else {
             // Empty bar
             className += "bg-neutral-200 dark:bg-neutral-800"
          }

          return <div key={bar} className={className} />
        })}
      </div>
    </div>
  )
}

function StackOverflowIcon(props: any) {
  return (
    <svg 
      viewBox="0 0 384 512" 
      fill="currentColor" 
      {...props}
    >
      <path d="M290.7 311L95 269.7 86.8 309l195.7 41zm51-87L188.2 95.7l-25.5 30.8 153.5 128.3zm-31.2 39.7L129.2 179l-16.7 36.5L293.7 300zM262 32l-32 24 119.3 160.3 32-24zm20.5 328h-200v39.7h200zm39.7 80H42.7V320h-40v160h359.5V320h-40z"/>
    </svg>
  )
}

function CredlyIcon(props: any) {
  return (
    <svg 
      viewBox="0 0 384 512" 
      fill="currentColor" 
      {...props}
    >
      <path d="M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L64 0zm96 320l64 0c44.2 0 80 35.8 80 80c0 8.8-7.2 16-16 16L96 416c-8.8 0-16-7.2-16-16c0-44.2 35.8-80 80-80zm-32-96a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM144 64l96 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-96 0c-8.8 0-16-7.2-16-16s7.2-16 16-16z" />
    </svg>
  )
}

function GpgModal({ isOpen, onClose, t }: { isOpen: boolean; onClose: () => void, t: any }) {
  const [copied, setCopied] = useState(false)
  const fingerprint = "CC95 0D77 1159 F4DB 729C 80D7 1631 7A68 1D33 B612"

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleCopy = () => {
    navigator.clipboard.writeText(fingerprint.replace(/\s/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()} 
      >
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-100 dark:border-neutral-800">
          <h3 className="text-xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
            <Lock className="h-5 w-5 text-green-600 dark:text-green-500" />
            {t.gpg.title}
          </h3>
          <button 
            onClick={onClose}
            className="text-neutral-500 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
          
          <div>
            <label className="text-xs font-mono uppercase text-neutral-500 dark:text-neutral-400 mb-1 block">{t.gpg.emailLabel}</label>
            <p className="text-neutral-900 dark:text-white font-medium select-all">douglas@ojuara.tech</p>
          </div>

          <div>
             <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-mono uppercase text-neutral-500 dark:text-neutral-400 block">{t.gpg.fingerprintLabel}</label>
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-green-600 dark:text-green-500 hover:underline"
                >
                  {copied ? <><Check className="h-3 w-3" /> {t.gpg.copied}</> : <><Copy className="h-3 w-3" /> {t.gpg.copy}</>}
                </button>
             </div>
            <div className="p-3 bg-neutral-100 dark:bg-neutral-950 rounded-lg font-mono text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 break-all border border-neutral-200 dark:border-neutral-800 leading-relaxed">
              {fingerprint}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div>
                <label className="text-xs font-mono uppercase text-neutral-500 dark:text-neutral-400 mb-1 block">{t.gpg.keyIdLabel}</label>
                <p className="font-mono text-sm text-neutral-900 dark:text-white select-all">0x16317A681D33B612</p>
             </div>
             <div>
                <label className="text-xs font-mono uppercase text-neutral-500 dark:text-neutral-400 mb-1 block">{t.gpg.publicKeyLabel}</label>
                <a 
                  href="https://keys.openpgp.org/search?q=douglas%40ojuara.tech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-green-600 dark:text-green-500 hover:underline flex items-center gap-1"
                >
                  {t.gpg.downloadKey} <ExternalLink className="h-3 w-3" />
                </a>
             </div>
          </div>

          {/* Guide Section */}
          <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800">
             <h4 className="font-bold text-neutral-900 dark:text-white mb-4">{t.gpg.guide.title}</h4>
             
             <ol className="space-y-4 text-sm text-neutral-600 dark:text-neutral-400 list-decimal list-inside">
                <li className="space-y-2">
                   <span>{t.gpg.guide.step1}</span>
                   <p className="text-xs text-neutral-400 pl-4">{t.gpg.guide.step1Note}</p>
                </li>
                
                <li className="space-y-2">
                   <span>{t.gpg.guide.step2}</span>
                   <div className="pl-4">
                      <CodeSnippet code="gpg --import CC950D771159F4DB729C80D716317A681D33B612.asc" t={t} />
                   </div>
                </li>

                <li className="space-y-2">
                   <span>{t.gpg.guide.step3}</span>
                    <div className="pl-4 space-y-1">
                      <CodeSnippet code="gpg --fingerprint douglas@ojuara.tech" t={t} />
                      <p className="text-xs mt-1">
                        <span className="font-bold">{t.gpg.guide.step3Label}</span> <br/>
                        <span className="font-mono text-[10px] sm:text-xs text-neutral-500">CC95 0D77 1159 F4DB 729C 80D7 1631 7A68 1D33 B612</span>
                      </p>
                    </div>
                </li>

                <li className="space-y-2">
                   <span>{t.gpg.guide.step4}</span>
                    <div className="pl-4">
                      <CodeSnippet code="gpg --encrypt -r douglas@ojuara.tech mensagem.txt" t={t} />
                   </div>
                </li>

                 <li className="space-y-2">
                   <span>{t.gpg.guide.step5}</span>
                   <div className="pl-4">
                      <a href="mailto:douglas@ojuara.tech" className="text-green-600 dark:text-green-500 hover:underline font-medium">douglas@ojuara.tech</a>
                   </div>
                </li>
             </ol>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-50 dark:bg-neutral-900/50 border-t border-neutral-100 dark:border-neutral-800 flex justify-end">
          <Button onClick={onClose} variant="ghost" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
            {t.gpg.close}
          </Button>
        </div>

      </div>
    </div>
  )
}

function CodeSnippet({ code, t }: { code: string, t: any }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } else {
        // Fallback for non-secure contexts (e.g. mobile testing on HTTP)
        const textArea = document.createElement("textarea")
        textArea.value = code
        textArea.style.position = "fixed"
        textArea.style.left = "-9999px"
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        try {
          document.execCommand('copy')
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch (err) {
          console.error('Fallback copy failed', err)
        }
        document.body.removeChild(textArea)
      }
    } catch (err) {
       console.error('Failed to copy!', err)
    }
  }

  return (
    <div className="relative group">
       <pre className="block bg-neutral-100 dark:bg-neutral-950 p-3 pr-8 rounded-lg text-xs font-mono select-all overflow-x-auto whitespace-pre-wrap text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 scrollbar-thin scrollbar-thumb-neutral-200 dark:scrollbar-thumb-neutral-800">
          {code}
       </pre>
       <button 
         onClick={handleCopy}
         className="absolute top-2 right-2 p-1.5 rounded-md text-neutral-400 hover:text-green-600 dark:hover:text-green-500 hover:bg-white dark:hover:bg-neutral-800 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
         title={t.gpg.copy}
         aria-label={t.gpg.copy}
       >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
       </button>
    </div>
  )
}
