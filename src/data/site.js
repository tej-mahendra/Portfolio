// Everything you are likely to edit lives in this file and the three JSON files beside it.
export const person = {
  name: 'Tej Mahendra',
  role: 'Full-stack developer & AI builder',
  intro:
    'I build web platforms and machine learning tools for learning, hiring and agriculture. Currently a Systems Engineer at TCS in Hyderabad.',
  email: 'reddytej15@gmail.com',
  resume: '/media/Tej-Mahendra-Resume.pdf',
  socials: [
    { title: 'GitHub', url: 'https://github.com/tej-mahendra' },
    { title: 'LinkedIn', url: 'https://www.linkedin.com/in/tej-mahendra' },
    { title: 'LeetCode', url: 'https://leetcode.com/u/Tej_Mahendra' },
  ],
  stats: [
    { value: '400+', label: 'LeetCode problems solved' },
    { value: '50+', label: 'Students mentored' },
    { value: '9.29', label: 'B.Tech CGPA' },
  ],
};

export const experience = [
  {
    role: 'Systems Engineer',
    org: 'Tata Consultancy Services',
    meta: 'May 2026 – Present · Hyderabad',
    text: 'Building AI-assisted verification features for an enterprise banking platform.',
    tags: ['AI / ML'],
  },
  {
    role: 'Flutter Development Intern',
    org: 'Linkfields Innovations',
    meta: 'Internship',
    text: 'Worked on cross-platform mobile app development with Flutter.',
    tags: ['Flutter'],
  },
  {
    role: 'Web Domain Master',
    org: 'Google Developer Student Club',
    meta: '2024 – 2025',
    text: 'Led hands-on React workshops and mentored 50+ students in web development fundamentals.',
    tags: ['React', 'Mentoring'],
  },
  {
    role: 'Student Council Member',
    org: 'PVP Siddhartha Institute of Technology',
    meta: 'From 2023',
    text: 'Planned technical events and coordinated student participation across campus activities.',
    tags: ['Leadership'],
  },
];

export const education = [
  { years: '2022 – 2026', title: 'B.Tech, Computer Science & Engineering', place: 'PVP Siddhartha Institute of Technology', score: 'CGPA 9.29' },
  { years: '2020 – 2022', title: 'Intermediate (Mathematics, Physics, Chemistry)', place: 'Sri Sarada Educational Institutions', score: '95.8%' },
  { years: '2020', title: 'Secondary schooling', place: 'St John’s EM High School', score: '97.8%' },
];

// Only tools that appear in your projects, resume or experience.
export const stack = {
  Languages: [['Java', 'Android and DSA'], ['Python', 'ML and APIs'], ['JavaScript', 'Web and Node'], ['C++', 'Competitive programming'], ['C', 'Systems basics'], ['SQL', 'Relational data']],
  Frontend: [['React', 'UI library'], ['Tailwind CSS', 'Utility-first styling'], ['Bootstrap', 'Component styles'], ['Vite', 'Build tooling']],
  Backend: [['Node.js', 'JavaScript runtime'], ['Express', 'Node.js framework'], ['Flask', 'Python microframework'], ['MongoDB', 'Document database'], ['Firebase', 'Auth and realtime data'], ['JWT', 'Token authentication']],
  'AI / ML': [['Scikit-learn', 'Classical ML'], ['TensorFlow', 'Deep learning'], ['PyTorch', 'Deep learning'], ['Pandas', 'Data wrangling'], ['NumPy', 'Numerical computing'], ['Gemini API', 'Semantic matching']],
  Mobile: [['Flutter', 'Cross-platform apps'], ['Android SDK', 'Native Android'], ['XML', 'Android layouts']],
  'Cloud & Tools': [['AWS', 'Cloud architecting'], ['Git', 'Version control'], ['Vercel', 'Deployment']],
};
