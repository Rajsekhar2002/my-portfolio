// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import orclLogo from './assets/tech_logo/orcl.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's
import nitLogo from './assets/company_logo/nit_logo.png';
// Education Section Logo's
import masLogo from './assets/education_logo/marshaghai_logo.png';
import pnsLogo from './assets/education_logo/sctevt.jpg';
import kecLogo from './assets/education_logo/BPUT.jpg';

// Project Section Logo's
import EmailWrietrLogo from './assets/work_logo/emailwriter.png';
import AssessmentLogo from './assets/work_logo/Assessment.png';
import bookfinderLogo from './assets/work_logo/book-finder.png';
import elearningLogo from './assets/work_logo/e-learning.png';
import sweetshopLogo from './assets/work_logo/sweetshop.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Oracle', logo: orclLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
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
  school: "State Council for Technical Education & Vocational Training Odisha(SCTEVT)",
  date: "May 2020 - June 2023",
  grade: "75.6%",
  desc: "Completed Diploma in Computer Science with strong focus on programming, networking, and database concepts. Worked on practical lab assignments and mini-projects that helped me build real-world problem-solving skills and a solid foundation in software development.",
  degree: "Diploma (Computer Science)",
},
{
  id: 2,
  img: kecLogo,
  school: "Biju Patnaik University of Technology Rourkela Odisha(BPUT)",
  date: "Aug 2026",
  // grade: "73.2%",
  desc: "Currently pursuing a B.Tech in Computer Science Engineering at BPUT. Actively learning core CS subjects including Data Structures, Operating Systems, DBMS, Computer Networks, and Full-Stack Development. Engaged in hands-on projects, hackathons, and tech communities to build strong practical skills.",
  degree: "Bachelor of Technology - B.Tech (Computer Science Engineering)",
}
  ];
  
  export const projects = [
{
      id: 0,
      title: "AI Email Generator",
      description:
      "Developed an AI-powered Email Generator using Spring Boot, React, and Google Gemini API to automatically generate professional emails based on user prompts. Built a responsive frontend with React and CSS, and implemented a Chrome Extension to allow users to generate emails directly within browser-based email platforms. Integrated RESTful APIs for seamless communication between frontend and backend services.",
      image: EmailWrietrLogo,
      tags: ["Java", "Spring Boot", "React", "Google Gemini API", "RESTful APIs", "Chrome Extension", "CSS"],
      github: "https://github.com/Rajsekhar2002/Email-Generator-React/blob/main/README.md",
      webapp: ""
    },

    {
      id: 1,
      title: "Assessment Management System",
      description:
      "Candidate Assessment API is a Spring Boot REST backend application that allows admins to create assessments and questions, candidates to attempt tests, and recruiters to view ranked results. The system automatically evaluates answers and calculates scores using clean layered architecture.",
      image: AssessmentLogo,
      tags: ["Java 17", "Spring Boot", "Spring Web", "Spring Data JPA", "Validation", "MySQL", "Maven", "Lombok", "Postman"],
      github: "https://github.com/Rajsekhar2002/Candidate-Assessment-API?tab=readme-ov-file",
      webapp: ""
    },
    {
      id: 2,
      title: "E-Learning Platform",
      description:
        "A responsive E-Learning platform designed to deliver online courses with a clean and intuitive user interface. The application features structured course sections, interactive components, and reusable React components for scalability. Tailwind CSS is used to implement a modern, mobile-first design, while JavaScript handles dynamic content rendering and user interactions. The project focuses on performance, UI consistency, and real-world frontend development practices.",
      image: elearningLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
      github: "https://github.com/Rajsekhar2002/E-learning-website",
      webapp: ""
    },

    {
        id: 3,
        title: "Sweet Shop Website",
        description:
          "A full-stack web application for managing a sweet shop, built with Node.js, Express, SQLite, and React. It includes user authentication, sweets inventory management, and a user-friendly interface for browsing and purchasing sweets.",       
           image: sweetshopLogo,
        tags: [" Node Js", "Express", "SQLite", "Tailwind CSS"],
        github: "https://github.com/Rajsekhar2002/sweet-shop-management",
        webapp: ""
    },

    {
        id: 4,
        title: "Book Finder App",
        description:
          "A React-based Book Finder application that allows users to search for books using the Google Books API. The app features a clean and responsive design with Tailwind CSS, enabling users to easily find and view book details.",       
          image: bookfinderLogo,
        tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
        github: "https://github.com/Rajsekhar2002/Book-Finder",
        webapp: "https://book-finder-lemon-ten.vercel.app/"
    }
  ];  