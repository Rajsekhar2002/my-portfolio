// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import nitLogo from './assets/company_logo/nit_logo.png';
// Education Section Logo's
import masLogo from './assets/education_logo/marshaghai_logo.png';
import pnsLogo from './assets/education_logo/PNS_logo.png';
import kecLogo from './assets/education_logo/krupajal_logo.png';

// Project Section Logo's
import bookfinderLogo from './assets/work_logo/book-finder.png';
import elearningLogo from './assets/work_logo/e-learning.png';
import sweetshopLogo from './assets/work_logo/sweetshop.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
{
  id: 1,
  img: nitLogo,
  role: "Full Stack Developer Intern",
  company: "Naresh i Technologies",
  date: "January 2025 - August 2025",
  desc: "Worked as a full-stack developer on web applications using HTML, CSS, JavaScript, ReactJS, Bootstrap for frontend, and Java (Servlets, JSP), Spring Boot, and Oracle/SQL for backend development. Developed reusable UI components, implemented server-side logic, managed database operations, debugged and optimized code, and enhanced user experience through responsive, full-stack solutions.",
  skills: [
    "Java",
    "JDBC, Servlets, JSP",
    "Spring Framework",
    "HTML",
    "CSS",
    "JavaScript",
    "ReactJS",
    "Bootstrap",
    "Oracle",
    "SQL",
    "Git",
    "GitHub"
  ],
}
  ];
  
  export const education = [
  {
  id: 0,
  img: masLogo,
  school: "Marshaghai College, Marshaghai",
  date: "Apr 2018 - Mar 2020",
  grade: "60%",
  desc: "Completed Class 12 with a focus on PCB (Physics, Chemistry & Biology). Actively participated in academic and extracurricular activities, strengthening analytical thinking, logical reasoning, and foundational science knowledge. Developed discipline and time management skills that have been beneficial in higher studies and project work.",
  degree: "CBSE (XII) - PCB Stream",
},
{
  id: 1,
  img: pnsLogo,
  school: "PNS School of Engineering & Technology, Kendrapara",
  date: "May 2020 - June 2023",
  grade: "75.6%",
  desc: "Completed Diploma in Computer Science with strong focus on programming, networking, and database concepts. Worked on practical lab assignments and mini-projects that helped me build real-world problem-solving skills and a solid foundation in software development.",
  degree: "Diploma (Computer Science)",
},
{
  id: 2,
  img: kecLogo,
  school: "KEC, Bhubaneswar",
  date: "Aug 2026",
  // grade: "73.2%",
  desc: "Currently pursuing a B.Tech in Computer Science Engineering at KEC, Bhubaneswar. Actively learning core CS subjects including Data Structures, Operating Systems, DBMS, Computer Networks, and Full-Stack Development. Engaged in hands-on projects, hackathons, and tech communities to build strong practical skills.",
  degree: "Bachelor of Technology - B.Tech (Computer Science Engineering)",
}
  ];
  
  export const projects = [
    {
      id: 0,
      title: "E-Learning Platform",
      description:
        "A responsive E-Learning platform designed to deliver online courses with a clean and intuitive user interface. The application features structured course sections, interactive components, and reusable React components for scalability. Tailwind CSS is used to implement a modern, mobile-first design, while JavaScript handles dynamic content rendering and user interactions. The project focuses on performance, UI consistency, and real-world frontend development practices.",
      image: elearningLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
      github: "https://github.com/Rajsekhar2002/E-learning-website",
      webapp: ""
    },

    {
        id: 1,
        title: "Sweet Shop Website",
        description:
          "A full-stack web application for managing a sweet shop, built with Node.js, Express, SQLite, and React. It includes user authentication, sweets inventory management, and a user-friendly interface for browsing and purchasing sweets.",       
           image: sweetshopLogo,
        tags: [" Node Js", "Express", "SQLite", "Tailwind CSS"],
        github: "https://github.com/Rajsekhar2002/sweet-shop-management",
        webapp: ""
    },

    {
        id: 2,
        title: "Book Finder App",
        description:
          "A React-based Book Finder application that allows users to search for books using the Google Books API. The app features a clean and responsive design with Tailwind CSS, enabling users to easily find and view book details.",       
          image: bookfinderLogo,
        tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
        github: "https://github.com/Rajsekhar2002/Book-Finder",
        webapp: ""
    }
  ];  