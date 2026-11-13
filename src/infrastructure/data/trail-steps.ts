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
