import { researchProjects } from "./content";

const byId = Object.fromEntries(researchProjects.map((project) => [project.id, project]));

const areas = [
  {
    id: "knowledge",
    title: "Knowledge representation and reasoning",
    intro:
      "I study how structured sources can improve what an online knowledge community says. My M.Tech thesis proposes using book content to enrich Wikipedia, and it also analyzes how question-answering communities respond. The community-response results are grouped with the network science projects below. A paper on LLM-driven knowledge graph construction has been accepted as a regular paper at ICSC 2027 and is listed on the publications page.",
    projectIds: ["mtech-thesis"],
  },
  {
    id: "grounded",
    title: "Knowledge-grounded LLMs and multi-agent systems",
    intro:
      "Cancer screening advice unfolds over several turns, not in one reply. I simulate those conversations, including culturally specific concerns, and score whether the dialogue stays accurate, complete, and on topic. A related manuscript on theory-grounded multi-turn screening communication is under review; the preprint is on the publications page.",
    projectIds: ["multiturn"],
  },
  {
    id: "evaluation",
    title: "LLM evaluation and safety",
    intro:
      "Fluent answers can still be hard to read, unsafe, or toxic. I compare language models on real breast and cervical cancer questions, and I test whether vision-language models can be prompted into harmful replies. Dialogue scoring for the multi-turn screening study is described in the section above.",
    projectIds: ["cancer-communication", "lvlm"],
  },
  {
    id: "networks",
    title: "Network science and online communities",
    intro:
      "I study who keeps question-answering communities active and which questions receive a fast first reply. This continues the community-analysis side of my M.Tech thesis.",
    projectIds: ["stackexchange", "response-time"],
  },
  {
    id: "efficient",
    title: "Supporting interest: efficient and domain-specific models",
    intro:
      "This is a smaller line of work: one published study of running threat-detection models on devices that cannot wait for the cloud.",
    projectIds: ["tinyml"],
  },
];

export const researchAreas = areas.map((area) => ({
  ...area,
  projects: area.projectIds.map((id) => byId[id]),
}));

export const professionalService = [
  "Reviewer, AAAI International Conference on Web and Social Media (ICWSM).",
  "Reviewer, JAMIA Open (Journal of the American Medical Informatics Association Open).",
  "Reviewer, International Workshop on Cyber Social Threats (CySoc), co-located with ICWSM. Reviewed six papers across the 2024, 2025, and 2026 editions.",
];
