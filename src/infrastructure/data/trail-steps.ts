import type { RawTrailStep } from "./raw-trail-step";

export const trailSteps: readonly RawTrailStep[] = [
  {
    id: "degree-esi-ipca",
    title: "Licenciatura em Engenharia de Sistemas Informáticos",
    category: "education",
    start: "2023-09",
    end: "2026-06",
    summary: "Instituto Politécnico do Cávado e do Ave (IPCA), Barcelos.",
    technologies: [],
  },
  {
    id: "zoo-management",
    title: "Zoo Management",
    category: "academic-project",
    start: "2024-09",
    end: "2025-06",
    summary:
      "Aplicação de consola em C# para gerir animais, funcionários, habitats, assistência " +
      "veterinária, clientes, espetáculos e bilhetes, dividida em bibliotecas de classes " +
      "(domínio, enumerações, abstrações, exceções, logging e uma coleção genérica) e coberta " +
      "por testes NUnit.",
    technologies: ["C#", ".NET 8", "NUnit"],
    repositoryLinks: [
      {
        label: "Repositório",
        url: "https://github.com/AlexandreVilaca1/object-oriented-programming",
      },
    ],
  },
  {
    id: "nextdoor",
    title: "NextDoor",
    category: "academic-project",
    start: "2025-02",
    end: "2025-06",
    summary:
      "Plataforma de vizinhança em que os residentes publicam tarefas, ganham pontos por " +
      "ajudar e trocam-nos por produtos de estabelecimentos parceiros. API em Node.js e " +
      "Express sobre SQL Server via Sequelize, com autenticação JWT e autorização por " +
      "vizinhança, e cliente web em React, TypeScript e Tailwind com dashboard de administração.",
    technologies: [
      "Node.js",
      "Express",
      "SQL Server",
      "Sequelize",
      "JWT",
      "React",
      "TypeScript",
      "Tailwind",
      "Jest",
    ],
    repositoryLinks: [
      {
        label: "Backend",
        url: "https://github.com/AlexandreVilaca1/nextdoor-backend",
      },
      {
        label: "Frontend",
        url: "https://github.com/AlexandreVilaca1/nextdoor-frontend",
      },
    ],
  },
  {
    id: "ai-impact-on-jobs",
    title: "AI Impact on Jobs by 2030",
    category: "academic-project",
    start: "2025-10",
    end: "2026-01",
    summary:
      "Análise de 3 000 registos de emprego para descobrir que profissões estão mais expostas " +
      "à automação até 2030: análise exploratória, clustering com K-Means, classificação do " +
      "risco com KNN e regressão logística e regras de associação com Apriori.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Mlxtend", "Jupyter"],
    repositoryLinks: [
      {
        label: "Repositório",
        url: "https://github.com/AlexandreVilaca1/ai-impact",
      },
    ],
  },
  {
    id: "loja-social-ipca",
    title: "Loja Social IPCA",
    category: "academic-project",
    start: "2025-10",
    end: "2026-01",
    summary:
      "Aplicação Android para a Loja Social do IPCA: stock, doações, beneficiários e " +
      "distribuições, com regras atómicas numa Cloud Function sobre PostgreSQL (Cloud SQL) " +
      "acedido por Firebase Data Connect e funções agendadas que enviam lembretes e alertas " +
      "de validade por email.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Hilt",
      "Cloud SQL",
      "Firebase Data Connect",
      "Cloud Functions",
    ],
    repositoryLinks: [
      {
        label: "Repositório",
        url: "https://github.com/AlexandreVilaca1/loja-social-ipca",
      },
    ],
  },
  {
    id: "smarthome-api",
    title: "SmartHome API",
    category: "academic-project",
    start: "2025-10",
    end: "2026-01",
    summary:
      "API REST em ASP.NET Core 8 com autenticação JWT para gerir utilizadores, casas e " +
      "dispositivos, apoiada por um serviço SOAP em WCF consumido pela própria API e por " +
      "uma base de dados PostgreSQL, com a meteorologia de cada casa vinda do OpenWeather.",
    technologies: ["C#", "ASP.NET Core 8", "WCF/SOAP", "PostgreSQL", "JWT", "Swagger"],
    repositoryLinks: [
      {
        label: "Repositório",
        url: "https://github.com/AlexandreVilaca1/smart-home-api",
      },
    ],
  },
  {
    id: "internship-teletab",
    title: "Estágio Profissional — Software Engineer",
    category: "experience",
    start: "2026-02",
    end: "2026-06",
    summary:
      "Teletab, Braga. Sistema de ligação de contas de clientes à App Store Connect e à " +
      "Google Play Console (JWT, OAuth 2.0) e microsserviços em Node.js integrados num " +
      "pipeline assíncrono em RabbitMQ.",
    technologies: [
      "C#",
      ".NET 9",
      "Entity Framework Core",
      "React",
      "TypeScript",
      "Node.js",
      "RabbitMQ",
      "OAuth 2.0",
      "Google Secret Manager",
      "xUnit",
    ],
  },
  {
    id: "masters-bioinformatics-uminho",
    title: "Mestrado em Bioinformática",
    category: "education",
    start: "2026-09",
    summary: "Universidade do Minho, Braga.",
    technologies: [],
  },
];
