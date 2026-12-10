// All portfolio content lives here. Edit this file, not the components.
export const profile = {
  name: "K N B Charron",
  role: "Full Stack Developer",
  headline: "I build and test polished mobile and web products.",
  intro:
    "2 years of experience with TypeScript, React Native, Go and PostgreSQL. Currently building Milo, a social game app, as both full stack developer and tester.",
  email: "knbcharron@gmail.com",
  phone: "+919381491118",
  github: "https://github.com/knbcharron",
  linkedin: "https://www.linkedin.com/in/knb-charron-16089a269",
  resume: "k n b charron_resume.pdf", // replace this PDF in /public with your new resume
  stats: [
    { value: 2, suffix: "+", label: "Years experience" },
    { value: 3, label: "Internships" },
    { value: 5, label: "Projects" },
    { value: 3, label: "Certifications" },
  ],
};

export const story = [
  { title: "Full stack, end to end", text: "React Native front ends and Go with PostgreSQL back ends, structured with Feature-Sliced Design." },
  { title: "Quality built in", text: "I write manual test cases and automate end-to-end flows with Maestro on the same product I develop." },
  { title: "Always learning", text: "Strong CS foundation (B.Tech CSE) with hands-on Java, SQL, React and applied ML projects." },
];

export const skills = [
  { group: "Frontend", items: [["React Native", "Milo front end"], ["React", "Milo front end"], ["TypeScript", "Milo"], ["Redux Toolkit"], ["RTK Query", "Milo data layer"], ["Feature-Sliced Design", "Milo architecture"], ["HTML"], ["CSS"]] },
  { group: "Backend", items: [["Go", "Milo back end"], ["Java"], ["End points creation"], ["Routing"]] },
  { group: "Database", items: [["PostgreSQL", "Milo database"], ["SQL"]] },
  { group: "Testing", items: [["Maestro Automation", "Milo E2E tests"],["Playwright Automation"] ,["Manual test cases", "Milo"],] },
  { group: "Tools", items: [["Git"], ["GitHub"], ["VS Code"]] },
  { group: "AI / ML (academic)", items: [["Python"], ["CNN"], ["TensorFlow"], ["Keras"], ["Flask"], ["pandas"], ["Hugging Face"]] },
];

// company / period: fill in when you have them; empty values are hidden.
export const experience = [
  {
    type: "Professional",
    role: "Full Stack Developer and Tester",
    org: "Milo (social game app)",
    company: "",
    period: "Present",
    points: [
      "Deliver features for a social game app where users make friends, chat with friends, play games, share fun and build stronger bonds.",
      "Build the front end with React Native, Redux Toolkit and RTK Query using Feature-Sliced Design; build the back end with Go and PostgreSQL.",
      "Automate end-to-end flows with Maestro and write and run manual test cases.",
    ],
    tags: ["TypeScript", "React Native", "Go", "PostgreSQL", "Maestro"],
  },
  { type: "Internships", role: "Cyber Security Internship", period: "Jan 2025 – Apr 2025" },
  { type: "Internships", role: "Infosys Springboard Internship", period: "Oct 2024 – Dec 2024" },
  { type: "Internships", role: "Java Internship", period: "May 2024 – Jul 2024" },
];

export const projects = [
  {
    title: "Milo", type: "Professional", image: "",
    desc: "A social game app where users make friends, play games, share fun and make bonds stronger.",
    role: "Full Stack Developer and Tester",
    features: ["React Native front end with RTK Query", "Go and PostgreSQL back end", "Maestro E2E tests and manual test cases"],
    tags: ["TypeScript", "React Native", "Redux Toolkit", "Go", "PostgreSQL", "Maestro"],
  },
  {
    title: "Medicine Recommendation System", type: "Academic", image: "medicine.jpg",
    desc: "A CNN-based system that predicts and recommends personalized medications from patient symptoms.",
    features: ["Aims to improve treatment precision and reduce adverse drug reactions", "Data-driven, context-aware analysis"],
    tags: ["Python", "ML", "CNN", "Flask", "pandas", "MySQL"],
  },
  {
    title: "Mental Health Support Chatbot", type: "Academic", image: "chatbot.jpg",
    desc: "An AI chatbot that gives conversational support on mental health topics with empathetic responses.",
    features: ["Understands user input with NLP and machine learning"],
    tags: ["Python", "TensorFlow", "Keras", "SQLite", "Hugging Face"],
  },
  {
    title: "Portfolio", type: "Personal", image: "portfolio.jpg",
    desc: "This website.", repo: "https://github.com/knbcharron/Portfolio", tags: ["React"],
  },
  { title: "Todo List", type: "Personal", image: "todo.jpg", desc: "A to-do list application.", tags: [] },
];

export const education = [
  { name: "B.Tech, Computer Science and Engineering", where: "Vemu Institute of Technology", years: "2022 – 2025", score: "82.0%" },
  { name: "Diploma, Electronics and Communication Engineering", where: "Vemu Institute of Technology", years: "2019 – 2022", score: "87.0%" },
  { name: "SSC", where: "Z.P. High School", years: "2018 – 2019", score: "GPA 10" },
];

export const certifications = [
  { name: "Java", by: "Wipro and HackerRank", image: "java Certification.png" },
  { name: "SQL", by: "HackerRank", image: "sql certification.jpg" },
  { name: "Responsive Web Design", by: "freeCodeCamp", image: "web certification.jpg" },
];
