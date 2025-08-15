import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 900, easing: "ease-out-quart", once: true });
  }, []);

  const skillCategories = [
    { title: "Programming Languages", skills: ["Java", "C++", "Python", "JavaScript", "C"] },
    { title: "Frontend", skills: ["React.js", "HTML", "CSS", "Bootstrap", "Tailwind"] },
    { title: "Backend", skills: ["Node.js", "Express.js", "Flask", "RESTful APIs"] },
    { title: "Databases", skills: ["SQL", "MongoDB", "Firebase"] },
    { title: "ML & Data Science", skills: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "TensorFlow", "PyTorch", "NLP"] },
    { title: "Cloud & Deployment", skills: ["Render", "Vercel", "AWS"] },
    { title: "Concepts", skills: ["OOP", "DBMS", "Computer Networks", "API Integration", "Agile/Scrum"] },
    { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Figma", "Jupyter Notebook", "Notion", "Canva"] },
  ];

  return (
    <section id="skills" className="relative py-24 px-6 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Decorative background accent */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-100 via-transparent to-pink-100 opacity-50"></div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center" data-aos="fade-up">
          <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Skills <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <div className="mt-3 h-1 w-24 bg-gradient-to-r from-indigo-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            A curated set of technologies and tools I’ve mastered to build scalable, high-quality applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="rounded-2xl p-6 shadow-xl border border-gray-100 bg-white/70 backdrop-blur-lg hover:shadow-2xl hover:border-indigo-200 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm font-medium rounded-full bg-gradient-to-r from-indigo-50 to-pink-50 text-indigo-700 border border-indigo-100 hover:from-indigo-100 hover:to-pink-100 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;




// import React, { useEffect } from 'react';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import { FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaLinux, FaJava, FaPython } from 'react-icons/fa';
// import { SiCplusplus, SiJavascript, SiBootstrap, SiNotion, SiTensorflow, SiMongodb } from 'react-icons/si';

// const skillGroups = [
//   {
//     title: 'Languages',
//     icons: [
//       { icon: <SiCplusplus />, name: 'C++' },
//       { icon: <FaJava />, name: 'Java' },
//       { icon: <SiJavascript />, name: 'JavaScript' },
//       { icon: <FaPython />, name: 'Python' },
//     ],
//   },
//   {
//     title: 'Frontend',
//     icons: [
//       { icon: <FaReact />, name: 'React.js' },
//       { icon: <FaHtml5 />, name: 'HTML' },
//       { icon: <FaCss3Alt />, name: 'CSS' },
//       { icon: <SiBootstrap />, name: 'Bootstrap' },
//     ],
//   },
//   {
//     title: 'Backend & DevOps',
//     icons: [
//       { icon: <FaLinux />, name: 'Linux' },
//       { icon: <SiMongodb />, name: 'MongoDB' },
//     ],
//   },
//   {
//     title: 'AI/ML',
//     icons: [
//       { icon: <SiTensorflow />, name: 'TensorFlow' },
//     ],
//   },
//   {
//     title: 'Tools',
//     icons: [
//       { icon: <FaGitAlt />, name: 'Git' },
//       { icon: <FaGithub />, name: 'GitHub' },
//       // { icon: < SiVisualstudiocode />, name: 'VS Code' },
//       { icon: <SiNotion />, name: 'Notion' },
//     ],
//   },
// ];

// const Skills = () => {
//   useEffect(() => {
//     AOS.init({ duration: 800 });
//   }, []);

//   return (
//     <section id="skills" className="py-16 px-4 bg-white">
//       <div className="max-w-7xl mx-auto space-y-12">
//         <h2 className="text-4xl font-bold text-center text-gray-800">Skills</h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
//           {skillGroups.map((group, index) => (
//             <div key={index} data-aos="fade-up" className="text-center space-y-4">
//               <h3 className="text-xl font-semibold text-gray-700">{group.title}</h3>
//               <div className="flex flex-wrap justify-center gap-6 text-4xl text-gray-600">
//                 {group.icons.map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="flex flex-col items-center text-sm text-gray-500 hover:text-black transition"
//                   >
//                     {item.icon}
//                     <span className="text-xs mt-1">{item.name}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

