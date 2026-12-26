/*
 * ─────────────────────────────────────────────────────────────
 *  All portfolio content lives here. Edit text, add projects,
 *  certificates or gallery items without touching components.
 * ─────────────────────────────────────────────────────────────
 *
 *  Images: drop files into src/Assets/Projects or src/Assets/Gallery,
 *  import them at the top of this file, and set `image` / `src`.
 *    e.g.  import nobgCover from "../Assets/Projects/nobg.png";
 *          ...  image: nobgCover,
 */

import childGptCover from "../Assets/Projects/child-gpt.jpg";
import priceTierCover from "../Assets/Projects/price-tier.png";
import laygentCover from "../Assets/Projects/laygent.jpeg";
import pragCover from "../Assets/Projects/prag.jpeg";
import nobgCover from "../Assets/Projects/nobg.jpeg";
import cfCover from "../Assets/Projects/codeforces-companion.png";
import Python from "../Assets/TechIcons/Python.svg";
import SQL from "../Assets/TechIcons/SQL.svg";
import PyTorch from "../Assets/TechIcons/pytorch.svg";
import ScikitLearn from "../Assets/TechIcons/scikitlearn.svg";
import Pandas from "../Assets/TechIcons/pandas.svg";
import NumPy from "../Assets/TechIcons/numpy.svg";
import Matplotlib from "../Assets/TechIcons/Matplotlib.svg";
import Seaborn from "../Assets/TechIcons/seaborn.svg";
import LangChain from "../Assets/TechIcons/langchain.svg";
import FastAPI from "../Assets/TechIcons/fastapi.svg";
import Flask from "../Assets/TechIcons/flask.svg";
import NextJs from "../Assets/TechIcons/Next.js.svg";
import ReactIcon from "../Assets/TechIcons/React.svg";
import GoogleCloud from "../Assets/TechIcons/Google Cloud.svg";
import Git from "../Assets/TechIcons/Git.svg";
import GitHub from "../Assets/TechIcons/GitHub.svg";
import Linux from "../Assets/TechIcons/Linux.svg";
import Nvidia from "../Assets/TechIcons/Nvidia.svg";
import langgraph from "../Assets/TechIcons/langgraph.svg";
import adk from "../Assets/TechIcons/adk.png";
import azure from "../Assets/TechIcons/azure.svg"
import lgbm from "../Assets/TechIcons/lgbm.png"
import stat from "../Assets/TechIcons/stat.png"
import cb from "../Assets/TechIcons/CatBoost.png"
import xgb from "../Assets/TechIcons/xgb.png"
import hf from "../Assets/TechIcons/huggingface.svg"
import pg from "../Assets/TechIcons/postgresql.svg"
import pbi from "../Assets/TechIcons/Power-Bi.svg"

export const profile = {
  name: "Mahalingam M",
  firstName: "Mahalingam",
  location: "Tenkasi, TN, India",
  email: "maha2k002@gmail.com",
  github: "https://github.com/Maha-lingam07",
  linkedin: "https://www.linkedin.com/in/mahalingam-2k02/",
  huggingface: "https://huggingface.co/mahalingam-07",
  kaggle: "https://www.kaggle.com/mahalingam07",
  status: "AI Quality Specialist @ Outlier AI",
  roles: [
    "AI / ML Practitioner",
    "Data Science Undergraduate",
    "AI Quality Analyst",
    "Builder of practical AI tools and Applications",
  ],
  tagline:
    "I build machine-learning models to solve real problems, and I help AI models get things right by Annotation and Evaluation.",
};

export const about = {
  paragraphs: [
    "I'm Mahalingam, a Data Science student at IIT Madras. I started out in Ceramic Technology at Anna University, where I learned to design experiments, measure carefully and learn from the trials that fail. I bring that same mindset to machine learning today.",
    "I work mostly with Python, PyTorch, scikit-learn and SQL. I love building Machine Learning and Deep Learning models from scratch, Fine Tuning LLMs for specific applications, Creating AI agents, RAG pipelines and AI powered applications.",
    "As an AI Quality Specialist at Outlier AI, I Annotate Training data and review Model responses for factual accuracy, helping train models that people can actually trust.",
  ],
  interests: [
    "Applied ML",
    "Model evaluation",
    "AI Applications",
    "Mathematics",
  ],
  highlights: [
    { value: "Top 2.15%", label: "at Python Course among 8.5K students" },
    { value: "90%+", label: "annotation accuracy at Outlier AI" },
    { value: "75%", label: "manual work cut by InSearch" },
    { value: "6", label: "featured builds across ML, GenAI & CV" },
  ],
};

/* Icons scroll across the top of the skillset. */
export const dailyDrivers = [
  ["Python", Python],
  ["PyTorch", PyTorch],
  ["scikit-learn", ScikitLearn],
  ["LangChain", LangChain],
  ["SQL", SQL],
  ["Pandas", Pandas],
  ["NumPy", NumPy],
  ["FastAPI", FastAPI],
  ["React", ReactIcon],
  ["Next.js", NextJs],
  ["Google Cloud", GoogleCloud],
  ["Linux", Linux],
  ["Git", Git],
  ["GitHub", GitHub],
];

/*
 * Skillset, grouped by what I do rather than by tool type.
 *  core  → shown as icon tiles (icon optional)
 *  extra → shown as small chips
 */
export const skillGroups = [
  {
    title: "Machine Learning",
    blurb: "Modelling tabular, image and time-series data, from baseline to tuned ensemble.",
    accent: "#c770f0",
    size: "wide",
    core: [
      ["Python", Python],
      ["PyTorch", PyTorch],
      ["scikit-learn", ScikitLearn],
      ["CUDA",Nvidia],
      ["LightGBM",lgbm],
      ["XGBoost",xgb],
      ["CatBoost",cb],
      ["Statsmodels",stat],
    ],
    extra: ["Data Processing","Feature engineering", "Predictive modelling",
      "Model evaluation","Hyperparameter Tuning","Transfer learning","Fine Tuning"],
  },
  {
    title: "Generative AI & LLMs",
    blurb: "Retrieval pipelines, agents, and the evaluation work that keeps them honest.",
    accent: "#7f8cff",
    size: "normal",
    core: [
      ["LangChain", LangChain],
      ["LangGraph",langgraph],
      ["Hugging Face",hf],
      ["NVIDIA NIM",Nvidia],
      ["Google ADK",adk],
      ["PG Vectors",pg]
    ],
    extra: ["Agentic AI", "RAG Pipeline"],
  },
  {
    title: "Data & Analytics",
    blurb: "Cleaning, exploring and explaining data to people who need answers.",
    accent: "#5ee7ff",
    size: "normal",
    core: [
      ["SQL", SQL],
      ["Pandas", Pandas],
      ["NumPy", NumPy],
      ["Matplotlib", Matplotlib],
      ["Seaborn", Seaborn],
      ["Power BI",pbi]
    ],
    extra: ["Tableau", "Looker","MS Excel"],
  },
  {
    title: "Build & Ship",
    blurb: "Turning models into apps, APIs and tools people can use.",
    accent: "#ff7ac6",
    size: "wide",
    core: [
      ["FastAPI", FastAPI],
      ["Flask", Flask],
      ["React", ReactIcon],
      ["Next.js", NextJs],
      ["MS Azure", azure],
      ["Linux", Linux],
      ["Git", Git],
      ["GitHub",GitHub]
    ],
    extra: [
      "TypeScript",
      "SQL Server",
      "Claude Code",
      "Codex",
      "Antigravity",
      "Opencode"
    ],
  },
];

/*
 * Featured projects (shown as cards, 2 per row).
 * Keep this to your best 6. Set `image` to an imported screenshot to
 * replace the generated cover. `link` / `demo` are optional.
 * `icon` is one of: building, home, robot, search, magic, flask
 */
export const featuredProjects = [
  {
    title: "Child-GPT",
    image: childGptCover,
    category: "Agentic AI",
    metric: "Live",
    icon: "home",
    accent: "#7f8cff",
    tech: ["Python", "Google ADK", "Flask", "Gemini 3.5 flash lite",],
    description:
      "A child-friendly chatbot powered by Google ADK and Gemini 3.5 Flash-Lite. It answers questions with simple, cheerful explanations, reviews responses for safety, and refines them before sharing. The web app features a friendly dog companion and a resettable chat.",
    link: "https://github.com/Maha-lingam07/Child-GPT",
  },
  {
    title: "Workspace Rental Price Tier Prediction",
    image: priceTierCover,
    category: "Machine Learning",
    metric: "0.75 macro-F1",
    icon: "building",
    accent: "#c770f0",
    tech: ["Python", "scikit-learn", "LightGBM", "XGBoost", "CatBoost",],
    description:
      "A four-class pricing model for 279,746 workspace listings. I engineered 259 features and stacked LightGBM, XGBoost and CatBoost under a Ridge meta-learner, reaching 0.7499 macro-F1 with five-fold stratified cross-validation.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "Laygent",
    image: laygentCover,
    category: "Agentic Platform",
    metric: "Live",
    icon: "flask",
    accent: "#ffb86b",
    tech: ["LangGraph", "FastAPI", "PostgreSQL", "Groq", "Streamlit"],
    description:
      "Laygent is a multi-agent AI platform that lets users ask plain-English questions about their documents, SQL databases and spreadsheets. A LangGraph supervisor sends each question to the right agent: document Q&A with page citations, read-only Text-to-SQL, or data analysis with charts. If a question needs several agents, it combines their answers.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "PRAG-Chat: Self-Healing RAG",
    image: pragCover,
    category: "Generative AI",
    metric: "Generator + critic agents",
    icon: "robot",
    accent: "#5ee7ff",
    tech: ["LangChain", "LangGraph", "Pinecone", "Hugging Face", "NVIDIA NIM"],
    description:
      "Chat with any PDF, with guardrails. Semantic retrieval feeds a generator agent, a critic agent grades every answer, weak queries are reformulated within a bounded loop, and the bot says so honestly when the evidence isn't there.",
    link: "https://github.com/Maha-lingam07/PRAG-CHAT",
  },
  {
    title: "NoBG: Background Remover",
    image: nobgCover,
    category: "Computer Vision",
    metric: "CUDA-accelerated",
    icon: "magic",
    accent: "#9d7bff",
    tech: ["Python", "PyTorch", "FastAPI", "RMBG / IS-Net","Transfer Learning"],
    description:
      "A fast, responsive background remover powered by an RMBG / IS-Net segmentation model. Images are processed entirely in memory with optional CUDA acceleration, and you can drop in a custom background before downloading.",
    link: "https://github.com/Maha-lingam07/NoBG",
  },
  {
    title: "Codeforces Companion",
    image: cfCover,
    category: "Python IDE",
    metric: "Live",
    icon: "magic",
    accent: "#9d7bff",
    tech: ["Python", "PyQT", "Jedi"],
    description:
      "CF Companion is a desktop app for writing, running and testing Python solutions to Codeforces problems. It runs your code on the input you give, compares the result with the expected output, and suggests code as you type using Jedi. It also shows any Codeforces user's rating, graphs, and contest and submission history in a modern PyQt6 interface.",
    link: "https://github.com/Maha-lingam07/Codeforces-Companion",
  },
];

/*
 * Other projects, shown as a bullet list under the featured cards.
 * Add entries like:
 *   { title: "Sentiment Analyzer", summary: "BERT fine-tuned on tweets", link: "https://github.com/..." },
 */
export const otherProjects = [];

/* Experience & education, shown as one timeline (newest first). */
export const journey = [
  {
    type: "work",
    title: "AI Quality Specialist",
    org: "Outlier AI",
    place: "Remote",
    period: "Nov 2025 – Present",
    points: [
      "Annotate multimodal data and write RLHF preference labels used to align enterprise LLMs.",
      "Hold annotation accuracy above 90% on datasets that feed directly into model training.",
      "Audit multi-turn and technical responses for factual consistency, logical coherence and instruction adherence.",
    ],
  },
  {
    type: "education",
    title: "BS in Data Science and Applications",
    org: "IIT Madras",
    place: "Online degree",
    period: "Ongoing",
    score: "Score: 71%",
    points: [
      "Building a foundation in statistics, programming and machine learning alongside hands-on projects.",
    ],
  },
  {
    type: "education",
    title: "BTech in Ceramic Technology",
    org: "Anna University, AC Tech",
    place: "Chennai",
    period: "Completed",
    score: "Score: 76.7%",
    points: [
      "Studied materials and manufacturing, where I first learned to run experiments, measure results and iterate.",
    ],
  },
  {
    type: "education",
    title: "HSC",
    org: "St Xavier's Hr Sec School",
    place: "Palayamkottai",
    period: "Completed",
    score: "Score: 84.1%",
    points: [
      "Studied Mathematics and Computer Science",
    ],
  },
];

/*
 * Certifications. `issuerKey` picks the badge icon:
 * microsoft, ibm, linkedin, google. `link` is your credential URL (optional).
 */
export const certifications = [
  {
    title: "Azure AI Fundamentals",
    issuer: "Microsoft Certified",
    issuerKey: "microsoft",
    detail: "Core AI and machine-learning concepts, and the Azure services that put them to work.",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/Mahalingam-0305/B5378EB35A62D99B?sharingId=D19425C8C2A968AF",
  },
  {
    title: "RDBMS with DB2",
    issuer: "IBM",
    issuerKey: "ibm",
    detail: "Relational database design, SQL and administration on IBM Db2.",
    link: "https://courses.cognitiveclass.ai/certificates/596537d9249546008b018a15de7e9bc5",
  },
  {
    title: "Linux CentOS",
    issuer: "LinkedIn Learning · NASBA CPE accredited",
    issuerKey: "linkedin",
    detail: "Working confidently on the Linux command line and administering CentOS systems.",
    link: "https://drive.google.com/file/d/1c9T2_YpDdhwDB7KdKCgWj53DYzJCFMqi/view?usp=drive_link",
  },
  {
    title: "Google Cloud Skill Badges",
    issuer: "Google Cloud",
    issuerKey: "google",
    detail: "Hands-on labs across Cloud SQL, BigQuery, Looker ML, AppSheet and related tools.",
    link: "https://www.skills.google/public_profiles/82434944-9b8a-41bd-89d9-b9743b1c92e8",
  },
];

/*
 * "Beyond Code": photos, drawings and other creative work.
 * category must be one of: Photography, Art, Making
 * Add photos like:
 *   import sunset from "../Assets/Gallery/sunset.jpg";
 *   { category: "Photography", title: "Marina at dusk", src: sunset },
 */
export const galleryCategories = ["Photography", "Art", "Making"];

export const gallery = [
  {
    category: "Making",
    title: "Glass hemisphere preparation",
    caption: "Mould design, glass melting and forming experiments.",
    src: "",
  },
];

/*
 * Live projects shown in the scrolling ticker at the top of the homepage.
 * Only the text is shown; clicking opens the url in a new tab.
 */
export const liveLinks = [
  { emoji: "🕹️", text: "Play your favourite vintage games at FunJar", url: "https://fun-jar.vercel.app/" },
  { emoji: "🧒", text: "Safest chatbot for Curious Children", url: "https://child-gpt.onrender.com/" },
];
