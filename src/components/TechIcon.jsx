import {
  siPython, siJavascript, siCplusplus, siC, siReact, siTailwindcss, siBootstrap, siVite,
  siNodedotjs, siExpress, siFlask, siMongodb, siFirebase, siJsonwebtokens, siScikitlearn,
  siTensorflow, siPytorch, siPandas, siNumpy, siGooglegemini, siFlutter, siAndroid, siXml,
  siGit, siVercel,
} from 'simple-icons';
import { Icon } from './Icon';

// Official brand marks (simple-icons). Names must match the entries in src/data/site.js.
const brands = {
  Python: siPython, JavaScript: siJavascript, 'C++': siCplusplus, C: siC, React: siReact,
  'Tailwind CSS': siTailwindcss, Bootstrap: siBootstrap, Vite: siVite, 'Node.js': siNodedotjs,
  Express: siExpress, Flask: siFlask, MongoDB: siMongodb, Firebase: siFirebase, JWT: siJsonwebtokens,
  'Scikit-learn': siScikitlearn, TensorFlow: siTensorflow, PyTorch: siPytorch, Pandas: siPandas,
  NumPy: siNumpy, 'Gemini API': siGooglegemini, Flutter: siFlutter, 'Android SDK': siAndroid,
  XML: siXml, Git: siGit, Vercel: siVercel,
};
// No brand mark in the package for these, so a plain symbol in the brand colour.
const generic = { Java: ['coffee', '#ED8B00'], SQL: ['database', '#3B82B8'], AWS: ['cloud', '#FF9900'] };

const luminance = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function TechIcon({ name }) {
  const brand = brands[name];
  if (brand) {
    const l = luminance(brand.hex);
    return (
      <span className={`tech${l < 0.2 || name === 'XML' ? ' dim' : ''}`} style={{ '--brand': `#${brand.hex}` }}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={brand.path} /></svg>
      </span>
    );
  }
  const [icon, color] = generic[name] || [];
  if (icon) return <span className="tech" style={{ '--brand': color }}><Icon name={icon} size={22} /></span>;
  return <span className="tech dim">{name.slice(0, 2)}</span>;
}
