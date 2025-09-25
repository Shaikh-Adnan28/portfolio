// Skills Section Logo's
import htmlLogo from "./assets/html-CfI0Cw-d.png";
import cssLogo from "./assets/css.png";
import sassLogo from "./assets/sass.png";
import javascriptLogo from "./assets/javascript.png";
import reactjsLogo from "./assets/reactjs.png";
import tailwindcssLogo from "./assets/tailwindcss.png";
import materialuiLogo from "./assets/materialui.png";
import bootstrapLogo from "./assets/bootstrap.png";
import mysqlLogo from "./assets/mysql.png";
import cLogo from "./assets/c.png";
import cppLogo from "./assets/cpp.png";
import gitLogo from "./assets/git.png";
import githubLogo from "./assets/github.png";
import vscodeLogo from "./assets/vscode.png";
import figmaLogo from "./assets/figma.png";
import netlifyLogo from "./assets/netlify.png";
import vercelLogo from "./assets/vercel.png";

// Experience Section Logo's
import nextLogo from "./assets/nextacc.png";

// Education Section Logo's
import gtuLogo from "./assets/gtu_logo.png";
import npLogo from "./assets/npccsm_logo.png";
import gsLogo from "./assets/gsheb.png";

// Project Section Logo's
import githubdetLogo from "./assets/gitd_Logo.png";
import tnLogo from "./assets/tn_Logo.png";
import sinLogo from "./assets/sing_Logo.jpg";
import taskremLogo from "./assets/task_rem.png";
import npmLogo from "./assets/npm.png";
import webverLogo from "./assets/web_dig.png";
import cmLogo from "./assets/cm.png";
import imagesearchLogo from "./assets/image_search.png";
import removebgLogo from "./assets/remove_bg.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const experiences = [
  // {
  //   id: 0,
  //   img: webverseLogo,
  //   role: "Front-end",
  //   company: "Webverse Digital",
  //   date: "April 2024 - Present",
  //   desc: "Developed dynamic and scalable web applications using the React Js, handling frontend the development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs and optimize application performance in an agile environment.",
  //   skills: [
  //     "HTML",
  //     "CSS",
  //     "JavaScript",
  //     "React JS",
  //     "Tailwind CSS",
  //     "Redux",
  //     "Bootstrap",
  //   ],
  // },
  {
    id: 1,
    img: nextLogo,
    role: "Front-end Devloper",
    company: "Next Academy",
    date: "July 2024 - aug 2025",
    desc: "Contributed to innovative projects as a Front-end, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
    skills: ["ReactJS", "JavaScript", "Tailwind CSS", "HTML", "CSS", "SQL"],
  },
];

export const education = [
  {
    id: 0,
    img: gtuLogo,
    school: "Gujarat University, Kalol",
    date: "july 2024 - april 2026",
    grade: "8.04 CGPA",
    desc: "I am currently Purshing Master's degree (MCA) in Computer Applications from GTU University, Kalol. Currently time at GTU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at GTU University has been instrumental in shaping my technical abilities and professional growth.",
    degree: "Master of Computer Applications - MCA",
  },
  {
    id: 1,
    img: npLogo,
    school: "NPCCSM College, Kadi",
    date: "July 2021- April 2024",
    grade: "75.5%",
    desc: "I completed my Bachelor's degree in Computer Application (B.C.A) from NPCCSM College, Kalol. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at NPCCSM College allowed me to work on projects that applied theoretical concepts to real-world problems.",
    degree: "Bachelor of Computer Application - BCA (Computer Science)",
  },
  {
    id: 2,
    img: gsLogo,
    school: "Vakhariya P.J. High School",
    date: "june 2020 - March 2021",
    grade: "66.66%",
    desc: "I completed my class 12 education from Vakhariya High School, Kalol, under the GHSEB board, where I studied Account, Statics, and Computer with Commerce.",
    degree: "GHSEB(XII) -  with Commerce",
  },
];

export const projects = [
  {
    id: 0,
    title: "GitHub Profile Detective",
    description:
      "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
    image: githubdetLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    webapp: "https://github-username-detective.netlify.app/",
  },
  {
    id: 1,
    title: "Gym Website",
    description:
      "Treina — a simple, responsive static landing page built with HTML, CSS, and Bootstrap.It uses Bootstrap’s grid and components for the hero, navigation, service cards, stats section, and a contact/booking form; custom CSS styles the visuals (typography, colors, spacing) and makes small layout tweaks. Perfect as a starter fitness site scaffold that easy to customize.",
    image: tnLogo,
    tags: ["HTML", "CSS", "Bootsrap"],
    github: "https://github.com/Shaikh-Adnan28/Treina",
    webapp: "https://shaikh-adnan28.github.io/Treina/",
  },
  {
    id: 2,
    title: "Singuliraty",
    description:
      "Built an informative website for Singularity programs and innovation initiatives.Showcased leadership, AI, automation, robotics, and space tech domains in a structured format.Focused on clear presentation of futuristic concepts with modern UI elements.",
    image: sinLogo,
    tags: ["Bootsrap", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Shaikh-Adnan28/singuliraty",
    webapp: "https://shaikh-adnan28.github.io/singuliraty/",
  },
];
