import type { RawTrailStep } from "./RawTrailStep";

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
    id: "ai-impact-on-jobs",
    title: "AI Impact on Jobs by 2030",
    category: "academic-project",
    start: "2025-10",
    end: "2026-01",
    summary:
      "Análise exploratória e clustering (K-Means) para segmentar profissões por salário, " +
      "escolaridade e risco de automação, com modelos de classificação (KNN, Regressão Logística) " +
      "e regras de associação (Apriori).",
    technologies: ["Python", "Scikit-learn", "Pandas", "Mlxtend"],
    repositoryUrl: "https://github.com/AlexandreVilaca1/ai-impact",
  },
  {
    id: "loja-social-ipca",
    title: "Loja Social IPCA",
    category: "academic-project",
    start: "2025-11",
    end: "2026-01",
    summary:
      "Aplicação Android para a gestão de stock, doações e distribuições da Loja Social do IPCA, " +
      "com base de dados em Cloud SQL e Cloud Functions para alertas de validade e lembretes por email.",
    technologies: ["Kotlin", "GCP", "Cloud SQL", "Cloud Functions", "Firebase Data Connect"],
    repositoryUrl: "https://github.com/AlexandreVilaca1/loja-social-ipca",
  },
  {
    id: "wwi-data-warehouse",
    title: "WWI Data Warehouse",
    category: "academic-project",
    start: "2026-02",
    end: "2026-05",
    summary:
      "Modelo dimensional sobre o OLTP Wide World Importers da Microsoft, com pipelines ETL " +
      "no Pentaho e Slowly Changing Dimensions.",
    technologies: ["PostgreSQL", "Pentaho Data Integration"],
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
    technologies: ["Node.js", "RabbitMQ", "OAuth 2.0", "Google Secret Manager", "xUnit"],
  },
  {
    id: "masters-bioinformatics-uminho",
    title: "Mestrado em Bioinformática",
    category: "education",
    start: "2026-09",
    summary: "Universidade do Minho, Braga.",
    technologies: [],
  },
  {
    id: "tmdb-data-pipeline",
    title: "TMDB Data Pipeline",
    category: "personal-project",
    start: "2026-11",
    end: "2026-11",
    summary:
      "Pipeline ELT diário que extrai dados da API do TMDB, transforma-os com dbt " +
      "e orquestra tudo com Airflow, num ambiente reproduzível em Docker.",
    technologies: ["Python", "Airflow", "dbt", "PostgreSQL", "Docker"],
    repositoryUrl: "https://github.com/AlexandreVilaca1/tmdb-data-pipeline",
  },
];
