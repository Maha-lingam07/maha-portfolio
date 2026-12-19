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

import Python from "../Assets/TechIcons/Python.svg";
import Java from "../Assets/TechIcons/Java.svg";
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

export const profile = {
  name: "Mahalingam M",
  firstName: "Mahalingam",
  location: "Chennai, India",
  email: "maha2k002@gmail.com",
  github: "https://github.com/Maha-lingam07",
  linkedin: "https://www.linkedin.com/in/mahalingam-2k02/",
  huggingface: "https://huggingface.co/mahalingam-07",
  kaggle: "https://www.kaggle.com/mahalingam07",
  status: "AI Quality Specialist @ Outlier AI",
  roles: [
    "AI / ML Practitioner",
    "Data Science @ IIT Madras",
    "LLM Evaluation & RLHF",
    "Builder of practical AI tools",
  ],
  tagline:
    "I build machine-learning systems that solve real problems, and I help AI models get things right by evaluating where they go wrong.",
};

export const about = {
  paragraphs: [
    "I'm Mahalingam, a Data Science student at IIT Madras who took an unusual road into AI. I started out in Ceramic Technology at Anna University, where I learned to design experiments, measure carefully and learn from the trials that fail. I bring that same mindset to machine learning today.",
    "I work mostly with Python, PyTorch, scikit-learn and SQL, building everything from gradient-boosted ensembles and neural networks to self-correcting RAG pipelines, computer-vision apps and AI-powered automation.",
    "As an AI Quality Specialist at Outlier AI, I review and label LLM responses for factual accuracy, sound reasoning and instruction-following, helping train models that people can actually trust.",
  ],
  interests: [
    "Applied ML",
    "LLM evaluation",
    "RAG systems",
    "Computer vision",
    "AI × Materials",
  ],
  highlights: [
    { value: "0.75", label: "macro-F1 on 279K listings" },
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
      ["LightGBM"],
      ["XGBoost"],
      ["CatBoost"],
      ["Statsmodels"],
    ],
    extra: ["Feature engineering", "Predictive modelling", "Transfer learning", "Model evaluation"],
  },
  {
    title: "Generative AI & LLMs",
    blurb: "Retrieval pipelines, agents, and the evaluation work that keeps them honest.",
    accent: "#7f8cff",
    size: "normal",
    core: [
      ["LangChain", LangChain],
      ["LangGraph"],
      ["RAG"],
      ["Hugging Face"],
      ["NVIDIA NIM"],
      ["Google ADK"],
    ],
    extra: ["RLHF data labelling", "LLM output evaluation"],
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
    ],
    extra: ["Power BI", "Tableau", "Looker"],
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
      ["Java", Java],
      ["Google Cloud", GoogleCloud],
      ["Linux", Linux],
      ["Git", Git],
    ],
    extra: [
      "TypeScript",
      "BigQuery",
      "Cloud SQL",
      "IBM Db2",
      "SQL Server",
      "DirectML",
      "GitHub",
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
    title: "Workspace Rental Price Tier Prediction",
    category: "Machine Learning",
    metric: "0.75 macro-F1",
    icon: "building",
    accent: "#c770f0",
    tech: ["Python", "LightGBM", "XGBoost", "CatBoost", "scikit-learn"],
    description:
      "A four-class pricing model for 279,746 workspace listings. I engineered 259 features and stacked LightGBM, XGBoost and CatBoost under a Ridge meta-learner, reaching 0.7499 macro-F1 with five-fold stratified cross-validation.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "Housing Price Prediction",
    category: "Deep Learning",
    metric: "R² 0.79",
    icon: "home",
    accent: "#7f8cff",
    tech: ["Python", "PyTorch", "scikit-learn", "Pandas", "NumPy"],
    description:
      "A PyTorch neural-network regressor trained on 20,640 California housing records. Geographic feature engineering and leak-free scaling (fitted on training data only) delivered R² 0.79 and RMSE 0.53 on a held-out 10% split.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "PRAG-Chat: Self-Healing RAG",
    category: "Generative AI",
    metric: "Generator + critic agents",
    icon: "robot",
    accent: "#5ee7ff",
    tech: ["LangChain", "LangGraph", "Pinecone", "Hugging Face", "NVIDIA NIM"],
    description:
      "Chat with any PDF, with guardrails. Semantic retrieval feeds a generator agent, a critic agent grades every answer, weak queries are reformulated within a bounded loop, and the bot says so honestly when the evidence isn't there.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "InSearch: Creator Research Automation",
    category: "AI Automation",
    metric: "75% less manual work",
    icon: "search",
    accent: "#ff7ac6",
    tech: ["TypeScript", "Next.js", "React", "Google Cloud", "NVIDIA models"],
    description:
      "An end-to-end platform for influencer campaigns: set up a campaign, review and score creators for relevance, generate personalised outreach emails and track every conversation, cutting manual effort by 75%.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "NoBG: Background Remover",
    category: "Computer Vision",
    metric: "CUDA-accelerated",
    icon: "magic",
    accent: "#9d7bff",
    tech: ["Python", "PyTorch", "FastAPI", "RMBG / IS-Net"],
    description:
      "A fast, responsive background remover powered by an RMBG / IS-Net segmentation model. Images are processed entirely in memory with optional CUDA acceleration, and you can drop in a custom background before downloading.",
    link: "https://github.com/Maha-lingam07",
  },
  {
    title: "Glass Hemisphere Prototype",
    category: "Materials R&D",
    metric: "Hands-on prototyping",
    icon: "flask",
    accent: "#ffb86b",
    tech: ["CATIA V5", "VMC machining", "Glass processing", "Mould design"],
    description:
      "A manufacturing study from design to furnace: moulds modelled in CATIA V5 and machined on a VMC, then trials with glass compositions, melting and forming. Preheating and controlled cooling tackled thermal shock; a flawless hemisphere stayed out of reach, but the lessons stuck.",
    link: "",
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
    link: "",
  },
  {
    title: "RDBMS with DB2",
    issuer: "IBM",
    issuerKey: "ibm",
    detail: "Relational database design, SQL and administration on IBM Db2.",
    link: "",
  },
  {
    title: "Linux CentOS",
    issuer: "LinkedIn Learning · NASBA CPE accredited",
    issuerKey: "linkedin",
    detail: "Working confidently on the Linux command line and administering CentOS systems.",
    link: "",
  },
  {
    title: "Google Cloud Skill Badges",
    issuer: "Google Cloud",
    issuerKey: "google",
    detail: "Hands-on labs across Cloud SQL, BigQuery, Looker ML, AppSheet and related tools.",
    link: "",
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
