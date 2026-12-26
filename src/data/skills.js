import { stack, stackAlso } from './site';

// The graph is built from the same stack data as the Tech stack grid, so adding a tool there adds it here.
// Only the connections below (and the cluster positions) are specific to the graph.
export const skillGroups = { languages: 'Languages', frontend: 'Frontend', backend: 'Backend', ai: 'AI / ML', mobile: 'Mobile', tools: 'Tools & Cloud' };
const KEY = { Languages: 'languages', Frontend: 'frontend', Backend: 'backend', 'AI / ML': 'ai', Mobile: 'mobile', 'Tools & Cloud': 'tools' };

// Where each cluster sits on wide screens [x, y] as a fraction of the stage. Phones stack them top to bottom.
export const groupAt = { languages: [.15, .27], ai: [.5, .3], backend: [.85, .27], frontend: [.16, .76], mobile: [.46, .82], tools: [.8, .74] };

// Tools with no logo get a short text badge instead.
const ALSO = {
  'REST APIs': ['API', 'Service interfaces'], FAISS: ['FS', 'Vector similarity search'], 'RAG pipelines': ['RAG', 'Retrieval-augmented generation'],
  Matplotlib: ['Plt', 'Plotting'], Seaborn: ['Sns', 'Statistical charts'],
};

const nodes = [];
Object.entries(stack).forEach(([cat, items]) => items.forEach(([id, note]) => nodes.push({ id, note, g: KEY[cat] })));
Object.entries(stackAlso).forEach(([cat, items]) => items.forEach((id) => {
  if (KEY[cat] && !nodes.some((n) => n.id === id)) nodes.push({ id, g: KEY[cat], abbr: ALSO[id]?.[0] ?? id.slice(0, 3), note: ALSO[id]?.[1] ?? 'Also working with' });
}));

const WIRES = [
  // Python is the hub of the AI work
  ['Python', 'FastAPI'], ['Python', 'Flask'], ['Python', 'PyTorch'], ['Python', 'Scikit-learn'], ['Python', 'Pandas'], ['Python', 'NumPy'],
  ['Python', 'LangChain'], ['Python', 'Gemini API'], ['Python', 'PaddleOCR'], ['Python', 'Google Colab'], ['Python', 'SQL'],
  ['Pandas', 'NumPy'], ['NumPy', 'Scikit-learn'], ['Scikit-learn', 'PyTorch'], ['Pandas', 'Matplotlib'], ['Matplotlib', 'Seaborn'], ['Seaborn', 'Pandas'],
  ['LangChain', 'Gemini API'], ['LangChain', 'Llama 3.1'], ['LangChain', 'RAG pipelines'], ['RAG pipelines', 'FAISS'], ['Llama 3.1', 'Gemini API'], ['FAISS', 'FastAPI'], ['PaddleOCR', 'FastAPI'],
  // web
  ['JavaScript', 'React'], ['JavaScript', 'Node.js'], ['JavaScript', 'HTML'], ['HTML', 'CSS'], ['CSS', 'Tailwind CSS'], ['CSS', 'Bootstrap'], ['React', 'Tailwind CSS'], ['React', 'Bootstrap'],
  ['Node.js', 'Express'], ['Express', 'MongoDB'], ['Express', 'REST APIs'], ['FastAPI', 'REST APIs'], ['Flask', 'REST APIs'], ['REST APIs', 'Postman'], ['SQL', 'FastAPI'],
  ['React', 'Firebase'], ['React', 'Vercel'], ['Node.js', 'Vercel'], ['Figma', 'React'], ['Figma', 'Flutter'],
  // mobile
  ['Java', 'Android SDK'], ['Flutter', 'Android SDK'], ['Flutter', 'Firebase'], ['Flutter', 'REST APIs'], ['C++', 'Java'],
  // tools and cloud
  ['Git', 'GitHub'], ['GitHub', 'Vercel'], ['VS Code', 'Git'], ['Notion', 'Figma'], ['AWS', 'Azure'], ['AWS', 'FastAPI'], ['Azure', 'Gemini API'],
];

const ids = new Set(nodes.map((n) => n.id));
export const links = WIRES.filter(([a, b]) => ids.has(a) && ids.has(b));
const degree = (id) => links.filter((l) => l.includes(id)).length;
// Orbs grow with how connected they are, so the hubs read first.
export const skills = nodes.map((n) => ({ ...n, size: Math.round(Math.min(68, 38 + degree(n.id) * 3.4)) }));
