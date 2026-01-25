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
  Wallet
} from "lucide-react"
import Image from "next/image"

// --- TRANSLATIONS ---
const translations = {
// ... (omitted for brevity, assume keeping existing translations map)
  pt: {
    role: "Senior Backend Developer",
    intro: "Senior Backend Developer especializado em construir APIs robustas, microsserviços e arquiteturas escaláveis com Java, Spring Boot e AWS.",
    downloadCv: "Baixar PDF",
    sections: {
      about: "Sobre Mim",
      projects: "Projetos em Destaque",
      experience: "Experiência",
      techStack: "Tech Stack",
      softSkills: "Soft Skills",
      education: "Educação",
      languages: "Idiomas",
      contact: "Contato"
    },
    aboutText: [
      "Minha jornada com a tecnologia começou cedo, mas foi durante a graduação em Redes de Computadores que uma aula de programação, com seus códigos básicos para comunicação entre redes, desmistificou o desenvolvimento de software para mim. O que antes parecia um desafio intransponível, revelou-se um campo fascinante e acessível. Essa descoberta consolidou minha paixão por engenharia de software, arquitetura de soluções e o desenvolvimento de APIs robustas.",
      "Sou um entusiasta do aprendizado contínuo, mantendo-me atualizado através de cursos focados em programação e buscando certificações, como as da AWS. Acredito firmemente que a simplicidade leva à robustez no código, e vejo a inteligência artificial como a chave para a próxima fase da evolução tecnológica."
    ],
    experience: [
      {
        role: "Software Engineering Specialist",
        company: "Quod",
        date: "2025 - Atual",
        desc: [
          "Iniciando um novo capítulo como Software Engineering Specialist, focado em soluções inovadoras.",
          "Imersão na cultura, tecnologias e metodologias da empresa através de um processo de onboarding de excelência."
        ],
        duration: "10 meses"
      },
      {
        role: "Senior Software Engineer",
        company: "PicPay",
        date: "2024 - 2025",
        desc: [
          "Liderança técnica no desenvolvimento de soluções backend para clientes PF com Java e Spring Boot.",
          "Concepção de arquiteturas de microsserviços e sistemas Event-Driven (Apache Kafka) focados em escalabilidade.",
          "Experiência com bancos de dados relacionais (MySQL, PostgreSQL) e NoSQL (MongoDB).",
          "Aplicação de padrões como Layered, Hexagonal e Clean Architecture.",
          "Gestão de infraestrutura AWS (EKS, EC2, IAM, S3, RDS) e Kubernetes com CI/CD via ArgoCD."
        ],
        duration: "1 ano e 5 meses"
      },
      {
        role: "Full Stack Software Engineer",
        company: "Banco Original",
        date: "2015 - 2023",
        desc: [
          "Atuação no ciclo completo de desenvolvimento de produtos digitais como Full Stack.",
          "Desenvolvimento Mobile (Android/Java, iOS/Swift, Híbrido/Ionic) e Internet Banking (Angular).",
          "Backend com IBM Worklight e Rhino-JS.",
          "Otimização de performance e acessibilidade em soluções web para milhões de usuários."
        ],
        duration: "8 anos e 9 meses"
      }
    ],
    softSkills: ["Proatividade", "Comunicação", "Autogerenciamento", "Organização"],
    projects: {
      impostor: "Um jogo de estratégia, blefe e dedução para jogar com seus amigos. Dê dicas sutis, analise o comportamento do grupo e tome cuidado para não ser o próximo acusado!",
      finfamily: "O FinFamily ajuda famílias a organizarem seus gastos, planejarem o futuro e manterem a transparência total sobre as finanças de casa.",
      bethehero: "Plataforma para conectar ONGs a doadores. Node.js, React e React Native.",
      algafood: "API REST robusta com tratamentos de erro, paginação, e testes automatizados.",
      impostorCategory: "Game Web App",
      finfamilyCategory: "Sistema de Planejamento"
    },
    education: [
      { degree: "Análise e Desenvolvimento de Sistemas", school: "FIAP", date: "2015-2017" },
      { degree: "Redes de Computadores", school: "Senac", date: "2011-2013" }
    ],
    languagesList: [
      { code: "pt", name: "Português", score: 10 },
      { code: "en", name: "Inglês", score: 3.5 },
      { code: "es", name: "Espanhol", score: 5.5 }
    ],
    footer: "Desenvolvido com apoio da IA Gemini"
  },
  en: {
    role: "Senior Backend Developer",
    intro: "Senior Backend Developer specialized in building robust APIs, microservices, and scalable architectures with Java, Spring Boot, and AWS.",
    downloadCv: "Download PDF",
    sections: {
      about: "About Me",
      projects: "Featured Projects",
      experience: "Experience",
      techStack: "Tech Stack",
      softSkills: "Soft Skills",
      education: "Education",
      languages: "Languages",
      contact: "Contact"
    },
    aboutText: [
      "My journey with technology started early, but it was during my degree in Computer Networks that a programming class, with its basic codes for network communication, demystified software development for me. What once seemed like an insurmountable challenge turned into a fascinating and accessible field. This discovery consolidated my passion for software engineering, solution architecture, and the development of robust APIs.",
      "I am an enthusiast of continuous learning, keeping myself updated through programming-focused courses and pursuing certifications, such as those from AWS. I firmly believe that simplicity leads to robustness in code, and I see artificial intelligence as the key to the next phase of technological evolution."
    ],
    experience: [
      {
        role: "Software Engineering Specialist",
        company: "Quod",
        date: "2025 - Present",
        desc: [
          "Starting a new chapter as a Software Engineering Specialist, focused on innovative solutions.",
          "Immersion in the company's culture, technologies, and methodologies through an excellent onboarding process."
        ],
        duration: "10 months"
      },
      {
        role: "Senior Software Engineer",
        company: "PicPay",
        date: "2024 - 2025",
        desc: [
          "Technical leadership in backend solutions for individual clients using Java and Spring Boot.",
          "Design of microservices architectures and Event-Driven systems (Apache Kafka) focusing on scalability.",
          "Experience with relational (MySQL, PostgreSQL) and NoSQL (MongoDB) databases.",
          "Application of patterns such as Layered, Hexagonal, and Clean Architecture.",
          "AWS infrastructure management (EKS, EC2, IAM, S3, RDS) and Kubernetes with CI/CD via ArgoCD."
        ],
        duration: "1 year and 5 months"
      },
      {
        role: "Full Stack Software Engineer",
        company: "Banco Original",
        date: "2015 - 2023",
        desc: [
          "Involvement in the complete digital product development cycle as Full Stack.",
          "Mobile Development (Android/Java, iOS/Swift, Hybrid/Ionic) and Internet Banking (Angular).",
          "Backend with IBM Worklight and Rhino-JS.",
          "Performance optimization and accessibility in web solutions for millions of users."
        ],
        duration: "8 years and 9 months"
      }
    ],
    softSkills: ["Proactivity", "Communication", "Self-Management", "Organization"],
    projects: {
      impostor: "A strategy game of bluff and deduction to play with friends. Give subtle hints, analyze group behavior, and be careful not to be the next accused!",
      finfamily: "FinFamily helps families organize expenses, plan the future, and maintain total transparency over household finances.",
      bethehero: "Platform connecting NGOs to donors. Node.js, React, and React Native.",
      algafood: "Robust REST API with error handling, pagination, and automated testing.",
      impostorCategory: "Game Web App",
      finfamilyCategory: "Planning System"
    },
    education: [
      { degree: "Analysis and Systems Development", school: "FIAP", date: "2015-2017" },
      { degree: "Computer Networks", school: "Senac", date: "2011-2013" }
    ],
    languagesList: [
      { code: "pt", name: "English", score: 10 },
      { code: "en", name: "English", score: 3.5 },
      { code: "es", name: "Spanish", score: 5.5 }
    ],
    footer: "Developed with Gemini AI support"
  },
  es: {
    role: "Desarrollador Backend Senior",
    intro: "Desarrollador Backend Senior especializado en construir APIs robustas, microservicios y arquitecturas escalables con Java, Spring Boot y AWS.",
    downloadCv: "Descargar PDF",
    sections: {
      about: "Sobre Mí",
      projects: "Proyectos Destacados",
      experience: "Experiencia",
      techStack: "Tech Stack",
      softSkills: "Habilidades Blandas",
      education: "Educación",
      languages: "Idiomas",
      contact: "Contacto"
    },
    aboutText: [
      "Mi viaje con la tecnología comenzó temprano, pero fue durante mi graduación en Redes de Computadoras que una clase de programación, con sus códigos básicos para la comunicación entre redes, desmitificó el desarrollo de software para mí. Lo que antes parecía un desafío insuperable, resultó ser un campo fascinante y accesible. Este descubrimiento consolidó mi pasión por la ingeniería de software, la arquitectura de soluciones y el desarrollo de APIs robustas.",
      "Soy un entusiasta del aprendizaje continuo, manteniéndome actualizado a través de cursos centrados en programación y buscando certificaciones, como las de AWS. Creo firmemente que la simplicidad conduce a la robustez en el código, y veo la inteligencia artificial como la clave para la próxima fase de la evolución tecnológica."
    ],
    experience: [
      {
        role: "Software Engineering Specialist",
        company: "Quod",
        date: "2025 - Presente",
        desc: [
          "Iniciando un nuevo capítulo como Especialista en Ingeniería de Software, enfocado en soluciones innovadoras.",
          "Inmersión en la cultura, tecnologías y metodologías de la empresa a través de un proceso de onboarding de excelencia."
        ],
        duration: "10 meses"
      },
      {
        role: "Senior Software Engineer",
        company: "PicPay",
        date: "2024 - 2025",
        desc: [
          "Liderazgo técnico en soluciones backend para clientes individuales usando Java y Spring Boot.",
          "Diseño de arquitecturas de microservicios y sistemas Event-Driven (Apache Kafka) enfocados en escalabilidad.",
          "Experiencia con bases de datos relacionales (MySQL, PostgreSQL) y NoSQL (MongoDB).",
          "Aplicación de patrones como Layered, Hexagonal y Clean Architecture.",
          "Gestión de infraestructura AWS (EKS, EC2, IAM, S3, RDS) y Kubernetes con CI/CD vía ArgoCD."
        ],
        duration: "1 año y 5 meses"
      },
      {
        role: "Full Stack Software Engineer",
        company: "Banco Original",
        date: "2015 - 2023",
        desc: [
          "Actuación en el ciclo completo de desarrollo de productos digitales como Full Stack.",
          "Desarrollo Móvil (Android/Java, iOS/Swift, Híbrido/Ionic) y Banca por Internet (Angular).",
          "Backend con IBM Worklight y Rhino-JS.",
          "Optimización de rendimiento y accesibilidad en soluciones web para millones de usuarios."
        ],
        duration: "8 años y 9 meses"
      }
    ],
    softSkills: ["Proactividad", "Comunicación", "Autogestión", "Organización"],
    projects: {
      impostor: "Un juego de estrategia, farol y deducción para jugar con amigos. ¡Da pistas sutiles, analiza el comportamiento del grupo y ten cuidado de no ser el próximo acusado!",
      finfamily: "FinFamily ayuda a las familias a organizar gastos, planificar el futuro y mantener total transparencia sobre las finanzas del hogar.",
      bethehero: "Plataforma para conectar ONGs con donantes. Node.js, React y React Native.",
      algafood: "API REST robusta con manejo de errores, paginación y pruebas automatizadas.",
      impostorCategory: "Aplicación Web de Juegos",
      finfamilyCategory: "Sistema de Planificación"
    },
    education: [
      { degree: "Análisis y Desarrollo de Sistemas", school: "FIAP", date: "2015-2017" },
      { degree: "Redes de Computadoras", school: "Senac", date: "2011-2013" }
    ],
    languagesList: [
      { code: "pt", name: "Portugués", score: 10 },
      { code: "en", name: "Inglés", score: 3.5 },
      { code: "es", name: "Español", score: 5.5 }
    ],
    footer: "Desarrollado con apoyo de la IA Gemini"
  }
}

type Language = 'pt' | 'en' | 'es'

export default function ResumePage() {
  const [lang, setLang] = useState<Language>('pt')
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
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
             <div className="flex gap-4 items-center">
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
          <div className="relative aspect-square lg:aspect-auto lg:h-full w-full max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/50">
             <Image 
               src={mounted && resolvedTheme === 'light' ? "/profile-light.png" : "/profile.png"} 
               alt="Douglas Moraes" 
               fill 
               className="object-cover"
               priority
             />
          </div>
        </header>


        {/* === MAIN CONTENT GRID === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- LEFT COLUMN (Content) --- */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* ABOUT */}
            <section>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-3">
                <User className="h-6 w-6 text-green-600 dark:text-green-500" /> {t.sections.about}
              </h3>
              <div className="prose prose-neutral dark:prose-invert max-w-none text-neutral-600 dark:text-neutral-400 space-y-4">
                {t.aboutText.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* PROJECTS */}
            <section>
               <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8 flex items-center gap-3">
                <Rocket className="h-6 w-6 text-green-600 dark:text-green-500" /> {t.sections.projects}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProjectCard 
                  title="Impostor Game"
                  category={t.projects.impostorCategory}
                  image="/projects/impostor-game.png"
                  hoverImage="/projects/impostor-game.gif"
                  href="https://impostor-game.app.purplebit.com.br/"
                  description={t.projects.impostor}
                  icon={Gamepad2}
                />
                <ProjectCard 
                  title="FinFamily"
                  category={t.projects.finfamilyCategory}
                  image="/projects/finances-app.png"
                  hoverImage="/projects/finances-app.gif"
                  href="https://finances.app.purplebit.com.br/"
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
                />
                <ProjectCard 
                  title="AlgaFood API"
                  category="Java Spring Boot"
                  description={t.projects.algafood}
                  image="/projects/algafood-logo.png"
                  href="https://github.com/tiquinhonew/algafood-api"
                  imageFit="contain"
                />
              </div>
            </section>

             {/* EXPERIENCE */}
            <section className="space-y-8">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-green-600 dark:text-green-500" /> {t.sections.experience}
              </h3>
              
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
          <div className="lg:col-span-4 space-y-10">
            
            {/* SKILLS */}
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

            {/* SOFT SKILLS */}
            <SidebarBox title={t.sections.softSkills} icon={Sparkles}>
              <div className="flex flex-wrap gap-2">
                 {(t.softSkills || []).map((skill: string) => (
                   <span key={skill} className="text-sm font-mono text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-500/10 px-2 py-1 rounded">
                     {skill}
                   </span>
                 ))}
              </div>
            </SidebarBox>

            {/* EDUCATION */}
            <SidebarBox title={t.sections.education} icon={GraduationCap}>
              <div className="space-y-6">
                {t.education.map((edu: any, index: number) => (
                  <div key={index}>
                     <h4 className="text-neutral-900 dark:text-white font-medium">{edu.degree}</h4>
                     <p className="text-sm text-neutral-500 mt-1">{edu.school} • {edu.date}</p>
                  </div>
                ))}
              </div>
            </SidebarBox>

             {/* LANGUAGES */}
            <SidebarBox title={t.sections.languages} icon={Languages}>
               <div className="space-y-4">
                 {(t.languagesList as any[]).map((lang, i) => (
                   <LanguageItem key={i} name={lang.name} score={lang.score} />
                 ))}
               </div>
            </SidebarBox>

             {/* CONTACT MINI */}
             <SidebarBox title={t.sections.contact} icon={Mail}>
                <div className="space-y-4 text-sm">
                  <a href="https://purplebit.com.br" className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500">
                    <Globe className="h-4 w-4" /> purplebit.com.br
                  </a>
                   <a href="mailto:douglas@purplebit.com.br" className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400 hover:text-green-600 dark:hover:text-green-500">
                    <Mail className="h-4 w-4" /> douglas@purplebit
                  </a>
                   <div className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400">
                    <Phone className="h-4 w-4" /> (xx) xxxxx-xxxx
                  </div>
                </div>
             </SidebarBox>
          
          </div>
        </div>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 py-10">
          <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-center gap-1 text-sm text-neutral-500 text-center">
            <p>© {new Date().getFullYear()} Douglas Moraes. All rights reserved.</p>
            <p className="text-green-600 dark:text-green-500/80 font-mono text-xs">{t.footer}</p>
          </div>
        </footer>

      </div>
    </div>
  )
}

// --- SUB COMPONENTS ---

function SidebarBox({ title, icon: Icon, children }: { title: string, icon?: React.ElementType, children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 shadow-sm dark:shadow-none">
      <h4 className="text-lg font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
         {Icon ? <Icon className="h-5 w-5 text-green-600 dark:text-green-500" /> : <span className="w-1 h-5 bg-green-600 dark:bg-green-500 rounded-full inline-block" />}
         {title}
      </h4>
      {children}
    </div>
  )
}

function ExperienceItem({ role, company, date, duration, children, current }: any) {
  return (
    <div className="relative pl-8 before:absolute before:left-[-5px] before:top-2 before:h-2.5 before:w-2.5 before:rounded-full before:bg-neutral-300 dark:before:bg-neutral-800 hover:before:bg-green-500 before:transition-colors">
       <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
         <h4 className="text-xl font-bold text-neutral-900 dark:text-white">{company}</h4>
         <div className="flex flex-col items-end sm:items-end">
           <span className={`font-mono text-sm ${current ? 'text-green-600 dark:text-green-500' : 'text-neutral-500'}`}>{date}</span>
           {duration && <span className="text-xs text-neutral-400 dark:text-neutral-500 font-mono">({duration})</span>}
         </div>
       </div>
       <div className="text-green-700 dark:text-green-500/80 font-medium mb-3">{role}</div>
       <div className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
         {Array.isArray(children) ? (
            <ul className="list-disc list-outside ml-4 space-y-1">
              {children.map((item: string, i: number) => (
                <li key={i}>{item}</li>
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
