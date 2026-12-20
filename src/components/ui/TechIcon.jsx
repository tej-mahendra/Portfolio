import {
  siPython, siJavascript, siCplusplus, siReact, siHtml5, siCss, siTailwindcss, siBootstrap,
  siNodedotjs, siExpress, siFastapi, siFlask, siMongodb, siFirebase, siPytorch, siScikitlearn,
  siPandas, siNumpy, siGooglegemini, siLangchain, siPaddlepaddle, siMeta, siFlutter, siAndroid,
  siGit, siGithub, siPostman, siFigma, siNotion, siGooglecolab, siVercel,
} from 'simple-icons';
import { FaJava, FaAws } from 'react-icons/fa6';
import { VscAzure, VscVscode } from 'react-icons/vsc';
import { TbSql } from 'react-icons/tb';
import './TechIcon.css';

// Official marks from simple-icons: { path, hex }. Names match src/data/site.js.
const marks = {
  Python: siPython, JavaScript: siJavascript, 'C++': siCplusplus, React: siReact, HTML: siHtml5, CSS: siCss,
  'Tailwind CSS': siTailwindcss, Bootstrap: siBootstrap, 'Node.js': siNodedotjs, Express: siExpress,
  FastAPI: siFastapi, Flask: siFlask, MongoDB: siMongodb, Firebase: siFirebase, PyTorch: siPytorch,
  'Scikit-learn': siScikitlearn, Pandas: siPandas, NumPy: siNumpy, 'Gemini API': siGooglegemini,
  LangChain: siLangchain, PaddleOCR: siPaddlepaddle, 'Llama 3.1': siMeta, Flutter: siFlutter,
  'Android SDK': siAndroid, Git: siGit, GitHub: siGithub, Postman: siPostman, Figma: siFigma,
  Notion: siNotion, 'Google Colab': siGooglecolab, Vercel: siVercel,
};
// simple-icons dropped these logos, so they come from react-icons.
const components = {
  Java: [FaJava, 'ED8B00'], AWS: [FaAws, 'FF9900'], Azure: [VscAzure, '0078D4'],
  'VS Code': [VscVscode, '007ACC'], SQL: [TbSql, '4479A1'],
};

const luminance = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function TechIcon({ name }) {
  const mark = marks[name];
  const [Comp, hex] = components[name] || [];
  const color = mark?.hex || hex;
  if (!color) return <span className="tech dim">{name.slice(0, 2)}</span>;
  return (
    <span className={`tech${luminance(color) < 0.2 ? ' dim' : ''}`} style={{ '--brand': `#${color}` }}>
      {mark ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={mark.path} /></svg> : <Comp aria-hidden="true" />}
    </span>
  );
}
