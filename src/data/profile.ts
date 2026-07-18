export const profile = {
  name: "Bayu Damar Breh Pambudi",
  handle: "bayudamarbr",
  role: "Fullstack Web Developer & IT Support Specialist",
  location: "Majalengka, West Java, Indonesia",
  email: "bayudamar802@gmail.com",
  phone: "082115425345",
  linkedin: "https://www.linkedin.com/in/bayudamarbr",
  github: "https://github.com/bayudamarbr",
  summary:
    "Information System graduate with hands-on experience in fullstack web development using Laravel and React. Experienced in backend API development, database design, and cloud deployment through Bangkit Academy and professional internships. Former IT Support at Bank Rakyat Indonesia with strong troubleshooting and infrastructure support experience. Passionate about building scalable web applications and continuously improving technical skills.",
};

export type Experience = {
  company: string;
  location: string;
  role: string;
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    company: "PT Bank Rakyat Indonesia (Persero) Tbk",
    location: "Majalengka, West Java",
    role: "IT Staff / IT Support",
    period: "Nov 2025 — Present",
    points: [
      "Supported 34 work units by resolving hardware, software, and network issues.",
      "Handled implementation and maintenance of IT help desk, telecommunication networks, e-channels, and application systems.",
      "Monitored and supported daily operations of telecommunication networks and application systems.",
      "Provided and installed IT infrastructure, telecommunication networks, and e-channels.",
      "Backed up main data systems of electronic banking devices according to procedures.",
      "Processed daily data using Excel and assisted with daily administrative tasks.",
    ],
  },
  {
    company: "PT Arai Rubber Seal Indonesia",
    location: "Tangerang, Banten",
    role: "Information Technology Internship",
    period: "Feb 2024 — Jun 2024",
    points: [
      "Maintained and troubleshot the company's computer network systems to ensure optimal performance.",
      "Managed and maintained CCTV systems for security and monitoring purposes.",
      "Provided daily technical support to employees for hardware, software, and system-related issues.",
      "Developed and maintained the company's ERP system using C#.",
      "Designed system workflows and user interfaces using Figma.",
      "Assisted in the development of web-based applications using Laravel and React.",
    ],
  },
  {
    company: "Bangkit Academy — Google, Tokopedia, Gojek & Traveloka",
    location: "Bandung, West Java",
    role: "Cloud Computing Cohort",
    period: "Aug 2023 — Jan 2024",
    points: [
      "Deployed APIs and machine learning models on Google Cloud Platform.",
      "Studied and explored cloud computing systems and infrastructure.",
      "Developed backend APIs using JavaScript.",
    ],
  },
  {
    company: "CV. Febri Mitra Persada",
    location: "Cirebon, West Java",
    role: "Ecommerce Specialist",
    period: "Jun 2021 — Jun 2022",
    points: [
      "Managed ecommerce store operations, product listings, and order fulfillment.",
    ],
  },
];

export type EducationItem = {
  school: string;
  location: string;
  degree: string;
  period: string;
  points: string[];
};

export const education: EducationItem[] = [
  {
    school: "Universitas Negeri Semarang",
    location: "Semarang, Central Java",
    degree: "Bachelor of Information System — GPA 3.71 / 4.00",
    period: "Aug 2021 — Jun 2025",
    points: [
      "Worked as a Web Developer across various campus and partner projects.",
      "Participated in the MSIB (Merdeka program) internship track twice, gaining professional industry experience.",
      "Recognized as the youngest graduate in the 133rd graduation period.",
    ],
  },
  {
    school: "SMA Negeri 1 Palimanan",
    location: "Cirebon, West Java",
    degree: "Math and Natural Sciences",
    period: "Jul 2018 — May 2021",
    points: [],
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["PHP", "JavaScript", "TypeScript", "C#", "Python"] },
  { label: "Frameworks", items: ["Laravel", "React", "Vite"] },
  { label: "Data", items: ["MySQL", "MongoDB"] },
  { label: "Cloud & Tools", items: ["Google Cloud Platform", "Git", "REST API", "Figma"] },
  { label: "IT Infrastructure", items: ["Networking", "Information Security", "System Administration"] },
];

export const certifications: string[] = [
  "System Administration and IT Infrastructure Services",
  "Belajar Membuat Aplikasi Back-End untuk Pemula",
  "Google Cloud Computing Foundations: Networking — Build and Secure Networks in Google Cloud",
  "Google Cloud Computing Foundations: Infrastructure in Google Cloud",
];

export const languages: { label: string; level: string }[] = [
  { label: "Indonesian", level: "Native / Bilingual" },
  { label: "English", level: "Professional Working" },
  { label: "Javanese", level: "Professional Working" },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  period?: string;
  org?: string;
  link?: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    title: "IT Knowledge & Asset Management System",
    description:
      "Internal system for a bank branch IT team covering users & roles, unit & location, device/asset tracking, vendor management, knowledge base, monitoring schedules, and relocation history across seven modules.",
    tags: ["Requirements & UI Design", "ER Modeling", "HTML Prototype"],
  },
  {
    title: "PakarLele — Sistem Pakar Lele",
    description:
      "PHP-based expert system for catfish (lele) disease diagnosis using Forward Chaining and Certainty Factor methodology, with Gemini Vision AI for photo-based symptom detection and a multi-provider AI fallback chain.",
    tags: ["PHP", "MySQL", "Bootstrap", "Gemini Vision AI", "OpenRouter"],
  },
  {
    title: "Si Anjem — Online Transportation Booking System",
    description:
      "Web-based transportation booking platform connecting passengers with drivers through a seamless online booking experience. Includes user authentication, ride booking management, driver assignment, and real-time communication features to improve service efficiency and user convenience.",
    tags: ["Node.js", "Express.js", "MongoDB", "JavaScript", "REST API"],
    period: "Apr 2025 — May 2025",
    org: "Universitas Negeri Semarang",
  },
  {
    title: "REMAS — Rubber Seal Management System",
    description:
      "Enterprise Resource Planning (ERP) application built as the final project for an internship at PT Arai Rubber Seal Indonesia, a rubber seal manufacturer. Streamlines and optimizes the management of production processes, improving efficiency and accuracy across operations.",
    tags: ["C#", "Figma", "Microsoft SQL Server"],
    period: "Mar 2024 — Jun 2024",
    org: "PT Arai Rubber Seal Indonesia",
  },
  {
    title: "Nutrizen — Know Your Nutrition!",
    description:
      "Mobile application developed as a team capstone project for the Bangkit Academy program. Lets users scan food items for caloric information and track their daily caloric intake.",
    tags: ["Node.js", "Google Cloud Platform (GCP)"],
    period: "Nov 2023 — Dec 2023",
    org: "Bangkit Academy led by Google, Tokopedia, Gojek & Traveloka",
  },
  {
    title: "SPS — Sistem Pickup Sampah",
    description:
      "Waste pickup website where users can request a pickup anywhere, anytime. Core features include Pickup requests, Customer Service, Edit Profile, and Rating & Reviews, with separate customer and admin roles — admins can manage pickup data and read customer messages.",
    tags: ["PHP", "Bootstrap", "Laravel", "MySQL"],
    period: "May 2023 — Jun 2023",
    org: "Universitas Negeri Semarang",
  },
  {
    title: "Three Method Decision Support System Website",
    description:
      "Decision support system for finding the best ticket-booking website using the SAW, WP, and TOPSIS methods, weighing each criterion against a predetermined weight while letting alternatives be adjusted to the user's preferences.",
    tags: ["PHP", "Bootstrap", "Laravel", "MySQL"],
    period: "May 2023 — Jun 2023",
    org: "Universitas Negeri Semarang",
  },
];
