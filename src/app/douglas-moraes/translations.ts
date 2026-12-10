const getDuration = (startYear: number, startMonth: number, lang: 'pt' | 'en' | 'es'): string => {
  const startDate = new Date(startYear, startMonth - 1);
  const now = new Date();
  
  let months = (now.getFullYear() - startDate.getFullYear()) * 12 - startDate.getMonth() + now.getMonth();
  
  if (months <= 0) {
    return lang === 'pt' ? '1 mês' : lang === 'en' ? '1 month' : '1 mes';
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  let result = [];
  if (years > 0) {
    if (lang === 'pt') result.push(years === 1 ? '1 ano' : `${years} anos`);
    else if (lang === 'en') result.push(years === 1 ? '1 year' : `${years} years`);
    else if (lang === 'es') result.push(years === 1 ? '1 año' : `${years} años`);
  }
  if (remainingMonths > 0) {
    if (lang === 'pt') result.push(remainingMonths === 1 ? '1 mês' : `${remainingMonths} meses`);
    else if (lang === 'en') result.push(remainingMonths === 1 ? '1 month' : `${remainingMonths} months`);
    else if (lang === 'es') result.push(remainingMonths === 1 ? '1 mes' : `${remainingMonths} meses`);
  }
  
  if (result.length === 0) {
     return lang === 'pt' ? '1 mês' : lang === 'en' ? '1 month' : '1 mes';
  }
  
  const separator = lang === 'en' ? ' and ' : (lang === 'es' ? ' y ' : ' e ');
  return result.join(separator);
};

export const translations = {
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
    subtitles: {
      about: "Um pouco da minha história",
      projects: "Código em Ação",
      experience: "Minha trajetória profissional",
      techStack: "Ferramentas que domino",
      softSkills: "Habilidades comportamentais",
      education: "Formação acadêmica",
      languages: "Comunicação global",
      contact: "Vamos conversar?"
    },
    nav: {
      about: "Sobre",
      projects: "Projetos",
      experience: "Experiência"
    },
    aboutText: [
      "Minha jornada com a tecnologia começou cedo, mas foi durante a graduação em Redes de Computadores que uma aula de programação, com seus códigos básicos para comunicação entre redes, desmistificou o desenvolvimento de software para mim. O que antes parecia um desafio intransponível, revelou-se um campo fascinante e acessível. Essa descoberta consolidou minha paixão por engenharia de software, arquitetura de soluções e o desenvolvimento de APIs robustas.",
      "Sou um entusiasta do aprendizado contínuo, mantendo-me atualizado através de cursos focados em programação e buscando certificações, como as da AWS. Acredito firmemente que a simplicidade leva à robustez no código, e vejo a inteligência artificial como a chave para a próxima fase da evolução tecnológica."
    ],
    experience: [
      {
        role: "Senior Software Engineer",
        company: "Itaú",
        date: "Julho 2026 - Atual",
        desc: [
          "Atuação na vertical IAAS (Itaú as a Service), desenvolvendo APIs para soluções de Banking as a Service (BaaS).",
          "Construção de ecossistema de APIs para permitir que parceiros operem seus próprios serviços bancários sobre a infraestrutura do Itaú."
        ],
        duration: getDuration(2026, 7, 'pt')
      },
      {
        role: "Software Engineering Specialist",
        company: "Quod",
        date: "Abril 2025 - Julho 2026",
        desc: [
          "Atuação no time de Antifraude, liderando a modernização e reescrita completa de APIs críticas de alta performance.",
          "Participação em projeto corporativo para migração de bancos de dados legados para arquiteturas modernas em todos os sistemas.",
          "Desenvolvimento do 'Fraudômetro' (apresentado na FEBRABAN TECH): painel em tempo real com métricas e segmentações de fraudes a nível nacional."
        ],
        duration: "1 ano e 3 meses"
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
      coup: "Recriação digital multiplayer do clássico jogo de cartas Coup, fiel às regras oficiais. Conta com lobby ao vivo, salas públicas ou privadas, bots de IA para jogar solo, modo espectador configurável e ranking global.",
      coupCategory: "Jogo Multiplayer Web",
      rachao: "Plataforma completa para organizar, encontrar e administrar grupos de pelada (futebol). Conta com sorteio equilibrado de times por nível e posição, caixa do grupo, súmula ao vivo e estatísticas individuais dos atletas.",
      rachaoCategory: "Gestão Esportiva & Analytics",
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
      { code: "pt", name: "Português", score: 8.5 },
      { code: "en", name: "Inglês", score: 5.5 },
      { code: "es", name: "Espanhol", score: 6.0 }
    ],
    footer: "Desenvolvido com apoio da IA",
    gpg: {
      button: "Contato seguro (GPG)",
      title: "Contato Seguro (GPG)",
      emailLabel: "Email",
      fingerprintLabel: "Fingerprint",
      keyIdLabel: "Key ID",
      publicKeyLabel: "Chave Pública",
      downloadKey: "Baixar Chave Pública",
      copy: "Copiar",
      copied: "Copiado",
      close: "Fechar",
      guide: {
        title: "Como me enviar um e-mail seguro (GPG)",
        step1: "Baixe minha chave pública clicando em “Baixar Chave Pública”",
        step1Note: "(arquivo: CC950D771159F4DB729C80D716317A681D33B612.asc)",
        step2: "Importe a chave pública:",
        step3: "(Opcional) Confira o fingerprint:",
        step3Label: "Fingerprint esperado:",
        step4: "Criptografe sua mensagem:",
        step5: "Envie o arquivo gerado (mensagem.txt.gpg) por e-mail para"
      }
    }
  },
  en: {
    role: "Senior Backend Developer",
    intro: "Senior Backend Developer specialized in robust APIs, microservices, and scalable architectures with Java, Spring Boot, and AWS.",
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
    subtitles: {
      about: "A bit of my story",
      projects: "Code in Action",
      experience: "My professional journey",
      techStack: "Tools I master",
      softSkills: "Behavioral skills",
      education: "Academic background",
      languages: "Global communication",
      contact: "Let's talk?"
    },
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience"
    },
    aboutText: [
      "My journey with technology started early, but it was during my degree in Computer Networks that a programming class, with its basic codes for network communication, demystified software development for me. What once seemed like an insurmountable challenge turned into a fascinating and accessible field. This discovery consolidated my passion for software engineering, solution architecture, and the development of robust APIs.",
      "I am an enthusiast of continuous learning, keeping myself updated through programming-focused courses and pursuing certifications, such as those from AWS. I firmly believe that simplicity leads to robustness in code, and I see artificial intelligence as the key to the next phase of technological evolution."
    ],
    experience: [
      {
        role: "Senior Software Engineer",
        company: "Itaú",
        date: "July 2026 - Present",
        desc: [
          "Working in the IAAS (Itaú as a Service) vertical, developing APIs for Banking as a Service (BaaS) solutions.",
          "Building an API ecosystem enabling enterprise partners to operate their own banking services on top of Itaú's infrastructure."
        ],
        duration: getDuration(2026, 7, 'en')
      },
      {
        role: "Software Engineering Specialist",
        company: "Quod",
        date: "April 2025 - July 2026",
        desc: [
          "Worked in the Anti-Fraud team, leading the modernization and complete rewrite of critical high-performance APIs.",
          "Participated in the corporate migration from legacy database solutions to modern data architectures across all systems.",
          "Developed the 'Fraudometer' (showcased at FEBRABAN TECH): a real-time dashboard tracking national fraud metrics and analytics."
        ],
        duration: "1 year and 3 months"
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
      coup: "Real-time digital multiplayer recreation of the classic Coup card game, faithful to official rules. Features live lobbies, public or private rooms, AI bots for solo play, configurable spectator mode, and a global leaderboard.",
      coupCategory: "Multiplayer Web Game",
      rachao: "Complete platform to organize, discover, and manage recreational soccer groups. Features balanced team sorting by skill level and position, group treasury, live match center, and player analytics.",
      rachaoCategory: "Sports Management & Analytics",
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
      { code: "pt", name: "Portuguese", score: 8.5 },
      { code: "en", name: "English", score: 5.5 },
      { code: "es", name: "Spanish", score: 6.0 }
    ],
    footer: "Developed with AI support",
    gpg: {
      button: "Secure Contact (GPG)",
      title: "Secure Contact (GPG)",
      emailLabel: "Email",
      fingerprintLabel: "Fingerprint",
      keyIdLabel: "Key ID",
      publicKeyLabel: "Public Key",
      downloadKey: "Download Public Key",
      copy: "Copy",
      copied: "Copied",
      close: "Close",
      guide: {
        title: "How to send a secure email (GPG)",
        step1: "Download my public key by clicking “Download Public Key”",
        step1Note: "(file: CC950D771159F4DB729C80D716317A681D33B612.asc)",
        step2: "Import the public key:",
        step3: "(Optional) Check the fingerprint:",
        step3Label: "Expected fingerprint:",
        step4: "Encrypt your message:",
        step5: "Send the generated file (message.txt.gpg) via email to"
      }
    }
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
    subtitles: {
      about: "Un poco de mi historia",
      projects: "Código en Acción",
      experience: "Mi trayectoria profesional",
      techStack: "Herramientas que domino",
      softSkills: "Habilidades blandas",
      education: "Formación académica",
      languages: "Comunicación global",
      contact: "¿Hablamos?"
    },
    nav: {
      about: "Sobre",
      projects: "Proyectos",
      experience: "Experiencia"
    },
    aboutText: [
      "Mi viaje con la tecnología comenzó temprano, pero fue durante mi graduación en Redes de Computadoras que una clase de programación, con sus códigos básicos para la comunicación entre redes, desmitificó el desarrollo de software para mí. Lo que antes parecía un desafío insuperable, resultó ser un campo fascinante y accesible. Este descubrimiento consolidó mi pasión por la ingeniería de software, la arquitectura de soluciones y el desarrollo de APIs robustas.",
      "Soy un entusiasta del aprendizaje continuo, manteniéndome actualizado a través de cursos centrados en programación y buscando certificaciones, como las de AWS. Creo firmemente que la simplicidad conduce a la robustez en el código, y veo la inteligencia artificial como la clave para la próxima fase de la evolución tecnológica."
    ],
    experience: [
      {
        role: "Senior Software Engineer",
        company: "Itaú",
        date: "Julio 2026 - Presente",
        desc: [
          "Desempeño en la vertical IAAS (Itaú as a Service), desarrollando APIs para soluciones de Banking as a Service (BaaS).",
          "Construcción de un ecosistema de APIs para permitir que empresas aliadas operen sus propios servicios bancarios sobre la infraestructura de Itaú."
        ],
        duration: getDuration(2026, 7, 'es')
      },
      {
        role: "Software Engineering Specialist",
        company: "Quod",
        date: "Abril 2025 - Julio 2026",
        desc: [
          "Desempeño en el equipo Antifraude, liderando la modernización y reescritura completa de APIs críticas de alto rendimiento.",
          "Participación en la migración corporativa de bases de datos legadas a soluciones modernas en escala para todos los sistemas.",
          "Desarrollo del 'Fraudómetro' (presentado en FEBRABAN TECH): panel en tiempo real con métricas y segmentaciones de fraudes a nivel nacional."
        ],
        duration: "1 año y 3 meses"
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
          "Backend con IBM Worklight e Rhino-JS.",
          "Optimización de rendimiento y accesibilidad en soluciones web para millones de usuarios."
        ],
        duration: "8 años y 9 meses"
      }
    ],
    softSkills: ["Proactividad", "Comunicación", "Autogestión", "Organización"],
    projects: {
      coup: "Recreación digital multijugador del clásico juego de cartas Coup, fiel a las reglas oficiales. Cuenta con salas en vivo, partidas públicas o privadas, bots de IA para jugar solo, modo espectador configurable y ranking global.",
      coupCategory: "Juego Web Multijugador",
      rachao: "Plataforma completa para organizar, encontrar y administrar grupos de fútbol amateur. Cuenta con sorteo equilibrado de equipos por nivel y posición, control de caja, acta en vivo y estadísticas individuales.",
      rachaoCategory: "Gestión Deportiva & Analítica",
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
      { code: "pt", name: "Português", score: 8.5 },
      { code: "en", name: "Inglês", score: 5.5 },
      { code: "es", name: "Español", score: 6.0 }
    ],
    footer: "Desarrollado con apoyo de la IA",
    gpg: {
      button: "Contacto Seguro (GPG)",
      title: "Contacto Seguro (GPG)",
      emailLabel: "Email",
      fingerprintLabel: "Fingerprint",
      keyIdLabel: "Key ID",
      publicKeyLabel: "Clave Pública",
      downloadKey: "Descargar Clave Pública",
      copy: "Copiar",
      copied: "Copiado",
      close: "Cerrar",
      guide: {
        title: "Cómo enviarme un correo seguro (GPG)",
        step1: "Descarga mi clave pública haciendo clic en “Descargar Clave Pública”",
        step1Note: "(archivo: CC950D771159F4DB729C80D716317A681D33B612.asc)",
        step2: "Importa la clave pública:",
        step3: "(Opcional) Verifica el fingerprint:",
        step3Label: "Fingerprint esperado:",
        step4: "Cifra tu mensaje:",
        step5: "Envía el archivo generado (mensaje.txt.gpg) por correo electrónico a"
      }
    }
  }
};

export type Language = keyof typeof translations;
