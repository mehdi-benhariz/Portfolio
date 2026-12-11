// import emoji from "react-easy-emoji";

import microsoft from "./assets/img/icons/common/microsoft.png";
import ARSII from "./assets/img/icons/common/arsii.png";
import capgemini from "./assets/img/icons/common/capgemini.png";
import proxym from "./assets/img/icons/common/proxym.png";
import uwstout from "./assets/img/icons/common/uwstout.png";
import astrolab from "./assets/img/icons/common/astrolab.png";
import c4sam from "./assets/img/icons/common/C4SAM.png";
import cihub from "./assets/img/icons/common/cihub.png";
//import project previews
import booky from "./assets/img/previews/booky_preview.png";
import themaze from "./assets/img/previews/the_maze_preview.jpg";
import gitopsdemo from "./assets/img/previews/gitops_demo_preview_2.svg";
// import terraform from "./assets/img/previews/terraform_preview.webp";
import terraform from "./assets/img/previews/terraform.svg";


export const greetings = {
  name: "Mehdi Ben Hariz",
  title: "Hi there, I'm Mehdi",
  description:
    "Backend-focused full stack engineer with 4+ years across Python, Node.js, DevOps, and AI/MCP integration — building scalable backends and AI-powered features for startups and enterprise.",
  resumeLink: "_Resume_Mehdi_Ben_Hariz.pdf",
};

export const openSource = {
  githubUserName: "mehdi-benhariz",
};

export const contact = {};

export const auditOffer = {
  url: "https://audit.mehdibenhariz.dev/",
  pdf: "https://audit.mehdibenhariz.dev/AI-Engineering-Team-Audit.pdf",
};

export const socialLinks = {
  meduim: "https://medium.com/@benharizmehdi20",
  blogger: "https://blogging--it.blogspot.com/",
  github: "https://github.com/mehdi-benhariz",
  linkedin: "https://www.linkedin.com/in/mehdi-ben-hariz/",
};

export const skillsSection = {
  title: "What I do",
  subTitle:
    "Backend-focused full stack engineer delivering scalable systems and AI-powered features",
  skills: [
    "⚡ Build scalable backend services with Python, Node.js, and NestJS",
    "⚡ Ship reliable releases with Docker, GitLab CI/CD, and Azure",
    "⚡ Integrate LLMs, RAG, and MCP connectors into production workflows",
  ],
  //icon source is ,fontawesome
  softwareSkills: [
    // {
    //   skillName: "html-5",
    //   fontAwesomeClassname: "vscode-icons:file-type-html",
    // },
    // {
    //   skillName: "css3",
    //   fontAwesomeClassname: "vscode-icons:file-type-css",
    // },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "logos:javascript",
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "logos:typescript-icon",
    },
    {
      skillName: "python",
      fontAwesomeClassname: "logos:python",
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "logos:nodejs-icon",
    },
    {
      skillName: "express",
      fontAwesomeClassname: "logos:express",
    },
    {
      skillName: "nestjs",
      fontAwesomeClassname: "logos:nestjs",
    },
    {
      skillName: "django",
      fontAwesomeClassname: "logos:django",
    },
    {
      skillName: "postgresql",
      fontAwesomeClassname: "logos:postgresql",
    },

    {
      skillName: "mongoDB",
      fontAwesomeClassname: "logos:mongodb",
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "logos:docker-icon",
    },
    {
      skillName: "gitlab",
      fontAwesomeClassname: "logos:gitlab",
    },
    {
      skillName: "azure",
      fontAwesomeClassname: "logos:azure-icon",
    },
    {
      skillName: "git",
      fontAwesomeClassname: "logos:git-icon",
    },
  ],
};

export const workHighlights = [
  {
    name: "AI-powered MCP connector and payment portal (CI-HUB)",
    companylogo: cihub,
    badge: "Work highlight",
  },
];

export const educationInfo = [
  {
    schoolName: "ISSATso, Sousse, Tunisia",
    subHeader: "National Software Engineering Diploma",
    duration: "September 2019 – 2025",
    desc: "Software engineering degree program.",
    descBullets: ["Ranked 1st in major, 2021"],
  },
  {
    schoolName: "University of Wisconsin-Stout, USA",
    subHeader: "Exchange Year in Computer Science",
    duration: "September 2022 – May 2023",
    desc: "Exchange year as part of an international scholarship program.",
    descBullets: [
      "UGrad Scholarship recipient for academic excellence",
      "Developed cross-cultural collaboration skills",
    ],
  },
];

export const internships = [
  {
    role: "Mobile App Intern",
    company: "ARSII",
    companylogo: ARSII,
    date: "July 2021 – September 2021",
    desc: "Participated in the conception, prototyping, implementation and deployment of a cross-platform mobile app.",
  },
  {
    role: "Consultant Assistant",
    company: "Capgemini",
    companylogo: capgemini,
    date: "February 2022 – May 2022",
    desc: "Part of the Chinese architect community program. Learned and tested DevOps tools under the supervision of a company architect.",
  },
  {
    role: "Web Dev Intern",
    company: "Proxym-group",
    companylogo: proxym,
    date: "June 2022 – July 2022",
    desc: "Implemented the maker-checker concept in a web app designed for financial services using .NET and React.",
  },
  {
    role: "Research Intern",
    company: "UW-Stout",
    companylogo: uwstout,
    date: "February 2023 – April 2023",
    desc: "Worked with my supervisor on NoSQL databases, comparing different use cases and scenarios, presented findings at Research Day.",
  },
];

export const communityExperience = [
  {
    role: "Gold Microsoft Learn Student Ambassador (MLSA)",
    company: "Microsoft",
    companylogo: microsoft,
    date: "",
    desc:
      "Selected as part of a global community of campus leaders, mentoring students and driving tech community engagement.",
  },
  {
    role: "Co-founder",
    company: "Tunisia Dev Days",
    companylogo: astrolab,
    date: "",
    desc: "Community event connecting tech enthusiasts across Tunisia.",
  },
];

export const experience = [
  {
    role: "AI & Backend Engineer",
    company: "CI-HUB",
    companylogo: cihub,
    date: "January 2026 – Present",
    desc:
      "Built an AI-powered MCP connector for enterprise AI integrations and developed a payment portal for company products and subscriptions. Potsdam, Germany.",
  },
  {
    role: "Backend & DevOps Developer",
    company: "C4SAM",
    companylogo: c4sam,
    date: "July 2024 – January 2026",
    desc:
      "Developed scalable Django backend services, optimized GitLab CI/CD pipelines for deployment reliability, and implemented AI-powered features to automate business workflows. Vienna, Austria.",
  },
  {
    role: "Backend Developer",
    company: "Astrolab Agency",
    companylogo: astrolab,
    date: "June 2022 – April 2024",
    desc:
      "Developed RESTful APIs with Node.js, NestJS, and Express for a large-scale Qatari government project, using MongoDB and PostgreSQL for secure, scalable services. Sousse, Tunisia.",
  },
];

export const projects = [
  {
    name: "Mic Event Pro Apps",
    github: "https://shorturl.at/rnjse",
    link: "https://themaze.microsoftissatso.tn/",
    preview: themaze,
  },
  {
    name: "GitOps Demo",
    github: "https://github.com/mehdi-benhariz/demo-gitops",
    preview: gitopsdemo,
    link: "https://projects.mehdibenhariz.dev/project/2",
    badge: "Personal project",
  },
  {
    name: "Terraform Dev Environment",
    link: "https://github.com/mehdi-benhariz/dev-env-tarraform",
    github: "https://github.com/mehdi-benhariz/dev-env-tarraform",
    preview: terraform,
    badge: "Personal project",
  },
  {
    name: "Booky",
    github: "https://github.com/mehdi-benhariz/Booky",
    link: "https://booky-smoky.vercel.app/",
    preview: booky,
  },
  // {
  //   name: "covid tracker",
  //   github: "https://github.com/mehdi-benhariz/covid-tracker19",
  //   link: "http://covid-tracker19.surge.sh/",
  //   preview: "",
  // },
];

export const feedbacks = [
  {
    name: "Terrence Mason",
    feedback: ".",
  },
  {
    name: "Alexi",
    feedback: "",
  },
];
