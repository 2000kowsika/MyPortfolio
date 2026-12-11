import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

// Import technology icons
import javaIcon from "@/assets/java.png";
import cIcon from "@/assets/c.png";
import phpIcon from "@/assets/php.png";
import pythonIcon from "@/assets/python.png";
import djangoIcon from "@/assets/django.png";
import javascriptIcon from "@/assets/JavaScript.png";
import reactIcon from "@/assets/react.png";
import htmlIcon from "@/assets/html.png";
import cssIcon from "@/assets/css.png";
import bootstrapIcon from "@/assets/bootstrap.png";
import tailwindIcon from "@/assets/tailwindcss.png";
import gitIcon from "@/assets/git.png";
import githubIcon from "@/assets/github.png";
import mysqlIcon from "@/assets/mysql.png";
import reactNativeIcon from "@/assets/reactnative.png";
import nextjsIcon from "@/assets/nextJs.png";
import nodejsIcon from "@/assets/nodeJs.png";
import expressjsIcon from "@/assets/expressJs.png";
import mongodbIcon from "@/assets/mongoDB.png";
import typescriptIcon from "@/assets/typescript.png";
import vscodeIcon from "@/assets/vscode.png";
import figmaIcon from "@/assets/figma.png";
import carRental from "@/assets/carRental.jpg";
import homlyPro from "@/assets/homlyPro.png";
import gearsphere from "@/assets/gearsphere.png";
import pyramidEdu from "@/assets/pyramidEdu.jpg";
import portfolio from "@/assets/myPortfolio.jpg";
import hostelFix from "@/assets/hostelFix.png";
import springbootIcon from "@/assets/Spring_Boot.svg";
import firebaseUrl from "@/assets/firebase.png";
import postgresqlIcon from "@/assets/postgresql.png";
import postmanIcon from "@/assets/postman.webp";
import linuxIcon from "@/assets/linux.svg";

import profileImage from "@/assets/profile-image.png"; // Add your profile image

// Import university and school logos
import uwaLogo from "@/assets/uwu.jpg";
import kuravilLogo from "@/assets/kuravil-tamil-vidyalaya.jpg";
import udaiyarkadduLogo from "@/assets/udaiyarkaddu-maha-vidyalaya.jpg";

// Define skills with actual icons
export const skillsData = [
  // Frontend Skills
  [
    { id: 1, name: "JavaScript", icon: javascriptIcon },
    { id: 2, name: "TypeScript", icon: typescriptIcon },
    { id: 3, name: "React", icon: reactIcon },
    { id: 4, name: "Next.js", icon: nextjsIcon },
    { id: 5, name: "HTML", icon: htmlIcon },
    { id: 6, name: "CSS", icon: cssIcon },
    { id: 7, name: "Tailwind CSS", icon: tailwindIcon },
    { id: 8, name: "Bootstrap", icon: bootstrapIcon },
    { id: 9, name: "React Native", icon: reactNativeIcon },
  ],
  // Backend Skills
  [
    { id: 10, name: "Node.js", icon: nodejsIcon },
    { id: 11, name: "Express.js", icon: expressjsIcon },
    { id: 12, name: "PHP", icon: phpIcon },
    { id: 15, name: "Django", icon: djangoIcon },
    { id: 24, name: "Spring Boot", icon: springbootIcon },
    { id: 25, name: "Firebase", icon: firebaseUrl },
  ],
  // Database Skills
  [
    { id: 18, name: "MySQL", icon: mysqlIcon },
    { id: 19, name: "MongoDB", icon: mongodbIcon },
    { id: 26, name: "PostgreSQL", icon: postgresqlIcon },
  ],
  // Tools & Others
  [
    { id: 20, name: "Git", icon: gitIcon },
    { id: 21, name: "GitHub", icon: githubIcon },
    { id: 22, name: "VS Code", icon: vscodeIcon },
    { id: 23, name: "Figma", icon: figmaIcon },
    { id: 14, name: "Python", icon: pythonIcon },
    { id: 16, name: "Java", icon: javaIcon },
    { id: 17, name: "C", icon: cIcon },
    { id: 28, name: "Postman", icon: postmanIcon },
    { id: 29, name: "Linux", icon: linuxIcon },
  ],
];

export const NAVIGATION_LINKS = [
  { label: "About", href: "#about" },
  // { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  name: "Kowsika",
  greet: "Full Stack Developer",
  description: "",
};

export const PROJECTS = [
  {
    id: 1,
    name: "Car Rental",
    description:
      "A full-stack car rental application that enables users to search and rent vehicles across Sri Lanka with district-based filtering, online bookings, secure authentication and comprehensive administration features.",
    image: carRental,
    githubLink: "https://github.com/2000kowsika/CarRental",
    viewDemo: "https://lnkd.in/p/gBEVum5P",
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Multer",
      "Nodemailer",
      "Node-cron",
      "ImageKit",
      "Axios",
    ],
  },
  {
    id: 2,
    name: "GearSphere",
    description:
      "GearSphere(Academic project) is an advanced PC parts marketplace offering role-based user management, intelligent budget-driven PC builder tool, automated PC building recommendations, complete shopping experience, professional technician services, and comprehensive order tracking system developed with React.js frontend and PHP-MySQL backend",
    image: gearsphere,
    githubLink: "https://github.com/2000kowsika/GearSphere-FrontEnd",
    viewDemo: "https://lnkd.in/p/gnrEYnAU",
    tech: ["PHP", "React.js", "MySQL", "Bootstrap"],
  },
  {
    id: 3,
    name: "PyramidEdu",
    description:
      "A Smart Institute Management and Student Performance Prediction System designed to simplify academic management through intelligent analytics, AI-powered assistance and automated student performance monitoring.",
    image: pyramidEdu,
    githubLink: "https://github.com/2000kowsika/PyramidEdu_Frontend",
    backendGithubLink: "https://github.com/2000kowsika/PyramidEdu_Backend",
    viewDemo: "https://lnkd.in/p/gedQdWgQ",
    tech: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "JWT",
      "BCrypt",
      "Google Gemini API",
    ],
  },
  {
    id: 4,
    name: "HomlyPro",
    description:
      "A cross-platform on-demand home services and workforce management platform built with Flutter and Firebase for Customers, Service Technicians, and Administrators.",
    image: homlyPro,
    githubLink: "https://github.com/2000kowsika/HomelyPro",
    viewDemo: "",
    tech: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "FCM",
      "Firebase Storage",
      "Provider",
    ],
  },
  {
    id: 5,
    name: "HostelFix",
    description:
      "A full-stack hostel maintenance and facility management platform using a React (Vite) frontend and a Django REST API backend backed by a MySQL database.",
    image: hostelFix,
    githubLink: "https://github.com/2000kowsika/hostel-fix",
    viewDemo: "",
    tech: [
      "React",
      "Django",
      "Python",
      "MySQL",
      "Tailwind CSS",
      "Recharts",
      "Vite",
    ],
  },
  {
    id: 6,
    name: "My Portfolio Website",
    description:
      "A modern, responsive personal portfolio website showcasing my professional profile, technical skills, projects, certifications and development experience.",
    image: portfolio,
    githubLink: "https://github.com/2000kowsika/MyPortfolio",
    viewDemo:
      "https://my-portfolio-eight-gold-74.vercel.app/",
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React Icons",
      "EmailJS",
      "React Hot Toast",
      "HTML5 Canvas",
    ],
  },
  // Add more projects here
];

export const SOCIAL_MEDIA_LINKS = [
  {
    href: "https://github.com/account",
    icon: <FaGithub fontSize={50} className="hover:opacity-80" />,
  },
  {
    href: "https://www.linkedin.com/in/kowsika-kantharuban-32965631b",
    icon: <FaLinkedin fontSize={50} className="hover:opacity-80" />,
  },
  {
    href: "mailto:kantharubankowsika@gmail.com",
    icon: <FaEnvelope fontSize={50} className="hover:opacity-80" />,
  },
];

export const EDUCATION = [
  {
    degree: "Bsc(Hons) in Computer Science and Technology",
    institution: "Uva Wellassa University",
    duration: "September 2023 - September 2027",
    description: "Fundamendals to Advance computer science field education.",
    img: uwaLogo,
    imgAlt: "Uva Wellassa University",
  },
  {
    degree: "Secondary Education",
    institution: "Mu/Kuravil Tamil Vidyalaya",
    duration: "2012 – 2018",
    description: "Secondary level education",
    img: kuravilLogo,
    imgAlt: "Mu/Kuravil Tamil Vidyalaya",
  },
  {
    degree: "Secondary School",
    institution: "Mu/Udaiyarkaddu Maha Vidyalaya",
    duration: "2019 – 2021",
    description: "Advanced Level Mathematics",
    img: udaiyarkadduLogo,
    imgAlt: "Mu/Udaiyarkaddu Maha Vidyalaya",
  },
];

// Skills arrays - customize these with your skills
export const FRONTENDSKILLS = [
  {
    id: 1,
    icon: (
      <div className="w-12 h-12 bg-blue-500 rounded-md flex items-center justify-center text-white font-bold">
        JS
      </div>
    ),
    name: "JavaScript",
  },
  // Add more frontend skills
];

export const BACKENDSKILLS = [
  {
    id: 1,
    icon: (
      <div className="w-12 h-12 bg-green-500 rounded-md flex items-center justify-center text-white font-bold">
        N
      </div>
    ),
    name: "Node.js",
  },
  // Add more backend skills
];

export const DATABASE = [
  {
    id: 1,
    icon: (
      <div className="w-12 h-12 bg-orange-500 rounded-md flex items-center justify-center text-white font-bold">
        DB
      </div>
    ),
    name: "MongoDB",
  },
  // Add more database skills
];

export const CUSTOMTECS = [
  {
    id: 1,
    icon: (
      <div className="w-12 h-12 bg-purple-500 rounded-md flex items-center justify-center text-white font-bold">
        G
      </div>
    ),
    name: "Git",
  },
  // Add more tools/technologies
];

export const skills = [FRONTENDSKILLS, BACKENDSKILLS, DATABASE, CUSTOMTECS];

export interface CertificateItem {
  id: number;
  title: string;
  issuer: string;
  year: string;
  description: string;
  tags: string[];
  thumbnail: string;
  fileUrl: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 1,
    title: "UvaXtreme 1.0 - Certificate of Participation",
    issuer: "Uva Wellassa University of Sri Lanka (IEEE Student Branch)",
    year: "2024",
    description:
      "Participated in the UvaXtreme 1.1 Programming Competition organized by IEEE Uva Wellassa University Student Branch with team Losers!!!.",
    tags: ["Competitive Programming", "Algorithms", "Problem Solving"],
    thumbnail: "/certificates/uvaxtreme-certificate.png",
    fileUrl: "/certificates/uvaxtreme-certificate.png",
  },
  {
    id: 2,
    title: "30 Days MasterClass in UI/UX Design",
    issuer: "NoviTech R&D Private Limited",
    year: "2026",
    description:
      "Completed the 30-day intensive MasterClass in UI/UX Design (Certificate ID: NT_B24UIUXE11) covering user-centered interface workflows.",
    tags: ["UI/UX Design", "User Experience", "Design"],
    thumbnail: "/certificates/ui-ux-design-masterclass-thumb.png",
    fileUrl: "/certificates/ui-ux-design-masterclass.pdf",
  },
  {
    id: 3,
    title: "Python for Beginners",
    issuer: "University of Moratuwa, Sri Lanka (CODL)",
    year: "2025",
    description:
      "Completed the online learning programme in Python for Beginners conducted by the Department of Computer Science & Engineering.",
    tags: ["Python", "Programming", "Fundamentals"],
    thumbnail: "/certificates/python-for-beginners-thumb.png",
    fileUrl: "/certificates/python-for-beginners.pdf",
  },
  {
    id: 4,
    title: "Python Programming",
    issuer: "University of Moratuwa, Sri Lanka (CODL)",
    year: "2025",
    description:
      "Completed the online learning programme in Python Programming conducted by the Department of Computer Science & Engineering.",
    tags: ["Python", "Data Structures", "Problem Solving"],
    thumbnail: "/certificates/python-programming-thumb.png",
    fileUrl: "/certificates/python-programming.pdf",
  },
  {
    id: 5,
    title: "Introduction to Software Quality Assurance",
    issuer: "University of Moratuwa, Sri Lanka (CODL)",
    year: "2025",
    description:
      "Completed the online learning programme in Introduction to Software Quality Assurance conducted by the Department of Computer Science & Engineering.",
    tags: ["Software Quality Assurance", "Testing", "QA"],
    thumbnail: "/certificates/software-quality-assurance-thumb.png",
    fileUrl: "/certificates/software-quality-assurance.pdf",
  },
];
