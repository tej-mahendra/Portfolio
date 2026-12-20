// Everything you are likely to edit lives in this file and the JSON files beside it.
export const person = {
  name: "Tej Mahendra",
  tagline: "Learning. Building. Becoming.",
  intro: [
    "Welcome to my little corner of the internet — a collection of things I've built, experiences I've gained, ideas I've explored, and everything I'm becoming along the way.",
    "Make yourself at home.",
  ],
  about: {
    lead: "I’m interested in how things work, why they matter, and what they could become.",

    paragraphs: [
      "I’m Tej, an AI Engineer with a background in computer science and software development. Originally from Vijayawada and currently based in Hyderabad, I’m interested in the intersection of artificial intelligence, technology, creativity and everyday life.",

      "I’ve always been someone who asks questions, explores possibilities and enjoys figuring things out. I learn best through experimentation, and I find the process of turning an idea into something tangible just as rewarding as the outcome itself.",

      "My interests extend beyond engineering. From design and personal finance to music, puzzles and creative experiments, I enjoy exploring different perspectives and finding connections between seemingly unrelated things. I appreciate simplicity, attention to detail and the thought that goes into making something genuinely worthwhile.",

      "I believe growth is a continuous process, both professionally and personally. I want to keep learning, create things with purpose, help where I can, and become a little better at what I do and who I am.",
    ],
  },
  // Only used on the printed résumé, where a job title belongs.
  role: "Full-stack developer and AI engineer",
  email: "reddytej15@gmail.com",
  resume: "/resume/Tej-Mahendra-Resume.pdf",
  socials: [
    { title: "GitHub", url: "https://github.com/tej-mahendra" },
    { title: "LinkedIn", url: "https://www.linkedin.com/in/tej-mahendra" },
    { title: "LeetCode", url: "https://leetcode.com/u/Tej_Mahendra" },
  ],
};


export const experience = [
  {
    role: "Systems Engineer",
    org: "Tata Consultancy Services",
    meta: "May 2026 – Present",
    location: "Hyderabad",
    focus: "AI Engineering",
    text: "I build document checks for financial services. The software extracts details from submitted documents, compares them with application data and flags mismatches for review.",
    tags: ["Python", "FastAPI", "PaddleOCR", "LLMs"],
  },
  {
    role: "Software Trainee",
    org: "Linkfields Innovations",
    meta: "Jan – Apr 2025",
    location: "Hyderabad",
    text: "I worked on three Flutter apps for the South African market, building features, integrating REST APIs and supporting testing and releases.",
    tags: ["Flutter", "SDLC", "REST APIs"],
  },
];

export const education = [
  {
    years: "2022 – 2026",
    title: "B.Tech in Computer Science & Engineering",
    place: "PVP Siddhartha Institute of Technology",
    location: "Vijayawada",
    score: "CGPA 9.26/10",
  },
];

// Every name here needs an entry in src/components/ui/TechIcon.jsx. [name, one-line note]
export const stack = {
  Languages: [
    ["Python", "ML, APIs and automation"],
    ["Java", "Android and DSA"],
    ["JavaScript", "Web and Node"],
    ["C++", "DSA and STL"],
    ["SQL", "Relational data"],
  ],
  Frontend: [
    ["React", "UI library"],
    ["HTML", "Page structure"],
    ["CSS", "Styling and layout"],
    ["Tailwind CSS", "Utility-first styling"],
    ["Bootstrap", "Component styles"],
  ],
  Backend: [
    ["Node.js", "JavaScript runtime"],
    ["Express", "Node.js framework"],
    ["FastAPI", "Async Python APIs"],
    ["Flask", "Python microframework"],
    ["MongoDB", "Document database"],
    ["Firebase", "Auth and realtime data"],
  ],
  "AI / ML": [
    ["PyTorch", "Deep learning"],
    ["Scikit-learn", "Classical ML"],
    ["Pandas", "Data wrangling"],
    ["NumPy", "Numerical computing"],
    ["Gemini API", "LLM API"],
    ["LangChain", "LLM orchestration"],
    ["PaddleOCR", "Document OCR"],
    ["Llama 3.1", "Open-weight LLM"],
  ],
  Mobile: [
    ["Flutter", "Cross-platform apps"],
    ["Android SDK", "Native Android"],
  ],
  "Tools & Cloud": [
    ["Git", "Version control"],
    ["GitHub", "Code hosting"],
    ["Postman", "API testing"],
    ["VS Code", "Editor"],
    ["Figma", "UI design"],
    ["Notion", "Notes and docs"],
    ["Google Colab", "Notebooks"],
    ["AWS", "Cloud services"],
    ["Azure", "Cloud services"],
    ["Vercel", "Deployment"],
  ],
};
// Skills with no logo of their own are shown as plain chips under the grid.
export const stackAlso = {
  Backend: ["REST APIs"],
  "AI / ML": ["FAISS", "RAG pipelines", "Matplotlib", "Seaborn"],
};
