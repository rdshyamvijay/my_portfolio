export const supportedLanguages = ["en", "de"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export type LocalizedString = Record<SupportedLanguage, string>;
export type LocalizedStringArray = Record<SupportedLanguage, string[]>;

const makeCopy = (en: string, de: string): LocalizedString => ({ en, de });
const makeArrayCopy = (
  en: string[],
  de: string[],
): LocalizedStringArray => ({ en, de });

export const defaultLanguage: SupportedLanguage = "en";

export const siteConfig = {
  name: makeCopy("Shyamkumar Selvakumar", "Shyamkumar Selvakumar"),
  title: makeCopy("AI Engineer | LLM Applications & Automation", "KI-Ingenieur | LLM-Anwendungen & Automatisierung"),
  description: makeCopy("Shyamkumar Selvakumar builds LLM-powered applications, backend integrations, and workflow automation.", "Shyamkumar Selvakumar entwickelt LLM-Anwendungen, Backend-Integrationen und Workflow-Automatisierung."),
  accentColor: "#1d4ed8",
  social: {
    email: "rdshyamvijay99@gmail.com",
    linkedin: "https://www.linkedin.com/in/shyamkumar7/",
    github: "https://github.com/rdshyamvijay",
  },
  aboutMe: makeCopy(
    "I build AI features that fit into real workflows. At Nexus Politics, I turned a chat into a structured form people could review before submitting. I’m a working student at Infineon and pursuing an M.Sc. in Artificial Intelligence at BTU Cottbus–Senftenberg.",
    "Ich entwickle KI-Funktionen für konkrete Arbeitsabläufe. Bei Nexus Politics habe ich einen Chat entwickelt, der ein Formular vorbefüllt, das Nutzer:innen vor dem Absenden prüfen können. Ich bin Werkstudent bei Infineon und studiere Künstliche Intelligenz im Master an der BTU Cottbus–Senftenberg.",
  ),
  skills: ["Python", "TypeScript", "LLM APIs", "FastAPI", "n8n", "PostgreSQL"],
  techStacks: [],
  techStackSections: [
    {
      title: makeCopy("Applied AI", "Angewandte KI"),
      stacks: [
        { name: "LLM integration" },
        { name: "AI agents" },
        { name: "Mastra" },
        { name: "OpenAI API", icon: "/icons/openai.svg" },
        { name: "Gemini API", icon: "/icons/gemini.svg" },
        { name: "LangChain", icon: "/icons/langchain.svg" },
        { name: "Structured outputs" },
        { name: "Tool calling" },
        { name: "Text classification" },
        { name: "Classification testing" },
      ],
    },
    {
      title: makeCopy("Backend & APIs", "Backend & APIs"),
      stacks: [
        { name: "Python", icon: "/icons/python.svg" },
        { name: "TypeScript", icon: "/icons/typescript.svg" },
        { name: "JavaScript", icon: "/icons/javascript.svg" },
        { name: "FastAPI" },
        { name: "Node.js", icon: "/icons/nodejs.svg" },
        { name: "REST APIs" },
        { name: "GraphQL" },
        { name: "Zod" },
        { name: "PHP", icon: "/icons/php.svg" },
        { name: "Laravel" },
      ],
    },
    {
      title: makeCopy("Automation & Delivery", "Automatisierung & Deployment"),
      stacks: [
        { name: "n8n", icon: "/icons/n8n.svg" },
        { name: "Azure DevOps" },
        { name: "CI/CD" },
        { name: "Docker", icon: "/icons/docker.svg" },
        { name: "Git", icon: "/icons/git.svg" },
        { name: "GitHub", icon: "/icons/github.svg" },
        { name: "AWS", icon: "/icons/aws.svg" },
      ],
    },
    {
      title: makeCopy("Databases & Data Engineering", "Datenbanken & Data Engineering"),
      stacks: [
        { name: "PostgreSQL" },
        { name: "SQL", icon: "/icons/sql.svg" },
        { name: "Snowflake", icon: "/icons/snowflake.svg" },
        { name: "Oracle", icon: "/icons/oracle.svg" },
        { name: "Teradata" },
        { name: "MySQL", icon: "/icons/mysql.svg" },
        { name: "ETL" },
        { name: "Informatica", icon: "/icons/informatica.svg" },
        { name: "SSIS" },
      ],
    },
    {
      title: makeCopy("Frontend & App Development", "Frontend & App-Entwicklung"),
      stacks: [
        { name: "React", icon: "/icons/react.svg" },
        { name: "Next.js", icon: "/icons/nextjs.svg" },
        { name: "Astro" },
        { name: "Blade" },
        { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
        { name: "HTML", icon: "/icons/html5.svg" },
        { name: "CSS", icon: "/icons/css3.svg" },
        { name: "Firebase", icon: "/icons/firebase.svg" },
      ],
    },
    {
      title: makeCopy("Machine Learning & Analytics", "Maschinelles Lernen & Analytics"),
      stacks: [
        { name: "pandas" },
        { name: "scikit-learn" },
        { name: "Time-series forecasting" },
        { name: "Jupyter Notebooks" },
        { name: "Tableau", icon: "/icons/tableau.svg" },
        { name: "Power BI", icon: "/icons/powerbi.svg" },
      ],
    },
  ],
  projects: [
    { name: makeCopy("Nexus Politics: AI Intake Widget", "Nexus Politics: KI-gestützte Erfassung"), description: makeCopy("Built a conversational intake feature that turns a citizen’s free-form concern into structured fields they can review before submitting. The underlying submission can still work if AI enrichment fails.", "Entwickelte eine Chat-Funktion, die Anliegen in strukturierte Formularfelder überträgt. Nutzer:innen können diese vor dem Absenden prüfen. Das Formular kann auch ohne erfolgreiche KI-Anreicherung übermittelt werden."), link: "https://nexuspolitics.org/en/get-involved/new/concern", skills: ["TypeScript","Mastra","LLM integration","Structured outputs"] },
    { name: makeCopy("EdHorizon: Live Learning Platform", "EdHorizon: Lernplattform im Einsatz"), description: makeCopy("Built features for a live tutoring platform. Students can complete practice quizzes and share their results with their teacher; the app also supports homework and teacher feedback.", "Entwickelte Funktionen für eine Online-Nachhilfeplattform im laufenden Betrieb. Lernende können Übungsquizze bearbeiten und Ergebnisse mit Lehrkräften teilen. Die App unterstützt auch Hausaufgaben und Rückmeldungen."), link: "https://www.edhorizonlearning.com/app", skills: ["EdTech","Product engineering","Web development"] },
    { name: makeCopy("Bürgergeld AI Form Assistant", "KI-Formularassistent für Bürgergeld"), description: makeCopy("Built a prototype that collects answers through a conversation and uses them to prefill a PDF form for review.", "Entwickelte einen Prototyp, der Eingaben im Dialog erfasst und damit ein PDF-Formular zur Prüfung vorbefüllt."), link: "https://github.com/rdshyamvijay/Burgergeld-AI-Form-Assistant", skills: ["Laravel","PHP","Gemini API","PDF"] },
    { name: makeCopy("AI Tile Visualizer", "KI-Fliesenvisualisierung"), description: makeCopy("Built a prototype that lets users preview tile designs in a room photo using multimodal AI.", "Entwickelte einen Prototyp, mit dem sich Fliesendesigns mithilfe multimodaler KI in einem Raumfoto visualisieren lassen."), link: "https://github.com/rdshyamvijay/AI-Tile-Visualizer-app", skills: ["React","Gemini","Firebase"] },
  ],
  experience: [
    { company: makeCopy("Infineon Technologies", "Infineon Technologies"), title: makeCopy("Working Student", "Werkstudent"), dateRange: makeCopy("Current role", "Aktuelle Tätigkeit"), link: "https://www.infineon.com/", bullets: makeArrayCopy([], []) },
    { company: makeCopy("Nexus Politics", "Nexus Politics"), title: makeCopy("AI Engineer | Scholarship Internship", "KI-Ingenieur | Stipendienpraktikum"), dateRange: makeCopy("Feb–Mar 2026", "Feb.–März 2026"), link: "https://nexuspolitics.org/", bullets: makeArrayCopy(["Built an LLM-powered chat widget that prefills a citizen concern form from a conversation.","Integrated structured classification into the submission workflow so the AI output could be reviewed before sending."], ["Entwickelte ein LLM-gestütztes Chat-Widget, das ein Formular für Bürgeranliegen aus dem Dialog vorbefüllt.","Integrierte eine strukturierte Klassifizierung in den Ablauf, sodass die KI-Ausgabe vor der Übermittlung geprüft werden kann."]) },
    { company: makeCopy("Flex", "Flex"), title: makeCopy("Associate Software Engineer", "Associate Software Engineer"), dateRange: makeCopy("Oct 2021 – Sep 2023", "Okt. 2021 – Sept. 2023"), link: "https://flex.com/", bullets: makeArrayCopy(["Built and maintained ETL workflows and reporting pipelines for enterprise data."], ["Entwickelte und betreute ETL-Workflows und Reporting-Pipelines für Unternehmensdaten."]) },
  ],
  education: [
    {
      school: makeCopy(
        "Brandenburg University of Technology Cottbus-Senftenberg, Germany",
        "Brandenburgische Technische Universität Cottbus-Senftenberg, Deutschland",
      ),
      degree: makeCopy("M.Sc. Artificial Intelligence", "M.Sc. Künstliche Intelligenz"),
      dateRange: makeCopy("In progress", "Laufend"),
      achievements: makeArrayCopy([], []),
      link: "https://www.b-tu.de/",
    },
    {
      school: makeCopy(
        "Hindusthan Institute of Technology - Anna University, India",
        "Hindusthan Institute of Technology - Anna University, Indien",
      ),
      degree: makeCopy("B.E. Computer Science and Engineering", "B.E. Informatik und Ingenieurwesen"),
      dateRange: makeCopy("06/2017 – 04/2021", "06/2017 – 04/2021"),
      achievements: makeArrayCopy([], []),
    },
  ],
  certificates: [
    {
      title: makeCopy("Advanced SQL for Data Science", "Advanced SQL for Data Science"),
      link: "https://drive.google.com/file/d/1GC6a_UcHilQQ_M-YxwqW84-3IC1b8JL3/view?usp=sharing",
    },
    {
      title: makeCopy("Crew AI", "Crew AI"),
      link: "https://drive.google.com/file/d/1PeUe8VWpqYzlPpwoACXIpjx0FRhe3H4c/view?usp=sharing",
    },
    {
      title: makeCopy("Data Analyst Associate Certification", "Data Analyst Associate Certification"),
      link: "https://www.datacamp.com/certificate/DAA0011618095303?dc_referrer=https%3A%2F%2Fwww.linkedin.com%2F",
    },
    {
      title: makeCopy(
        "Developing AI Systems with the OpenAI API",
        "Entwicklung von KI-Systemen mit der OpenAI API",
      ),
      link: "https://drive.google.com/file/d/1fTPZZm2HkzHvCypfJkXEYxCa46a49AC9/view?usp=sharing",
    },
    {
      title: makeCopy("KNIME Analytics Platform", "KNIME Analytics Platform"),
      link: "https://drive.google.com/file/d/1O4JJMc3zNVq2Vi4g9Im2_dnByWVbv7qs/view?usp=sharing",
    },
    {
      title: makeCopy("LLMOps Concepts", "LLMOps-Konzepte"),
      link: "https://drive.google.com/file/d/1blB5MohsUekbDIc56oVo2v-2tWhtsbvW/view?usp=sharing",
    },
    {
      title: makeCopy("Power BI – Integrating AI and ML", "Power BI – Integration von KI und ML"),
      link: "https://drive.google.com/file/d/1kSm19IvJOwLoW41yzj6DWCuapMq3E-1V/view?usp=sharing",
    },
    {
      title: makeCopy(
        "Prompt Engineering with the OpenAI API",
        "Prompt Engineering mit der OpenAI API",
      ),
      link: "https://drive.google.com/file/d/16GGwxOxaeenms3bmdBNd1kYJXXsgUVJK/view?usp=sharing",
    },
    {
      title: makeCopy("Tableau for Data Science", "Tableau für Data Science"),
      link: "https://drive.google.com/file/d/1D324y-FlRO1y3WPX-4TkE0VsXD4C3l8-/view?usp=sharing",
    },
    {
      title: makeCopy("Working with Hugging Face", "Arbeiten mit Hugging Face"),
      link: "https://drive.google.com/file/d/1FExEWxuJuwCZ5maVO2o5KUX8llJlpFdG/view?usp=sharing",
    },
    {
      title: makeCopy("Working with the OpenAI API", "Arbeiten mit der OpenAI API"),
      link: "https://drive.google.com/file/d/19tibLK2UZKvjh1XPlcw5E8VwV0WZms7A/view?usp=sharing",
    },
  ],
};
