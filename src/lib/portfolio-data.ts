export const LINKEDIN_URL = "https://www.linkedin.com/in/rushi-patel-ce/";
export const EMAIL = "rushiap8905@gmail.com";

export const typingPhrases = [
  "AWS Cloud Infrastructure",
  "Linux & Docker Administration",
  "Networking & Cloud Troubleshooting",
] as const;

export type Stat =
  | { kind: "count"; value: number; suffix: string; label: string }
  | { kind: "text"; text: string; label: string };

export const HERO_BADGE = "Cloud Support & Infrastructure Intern";

export const ABOUT_BIO =
  "I'm a final-year B.Tech Computer Engineering student at Silver Oak University, Ahmedabad, focused on cloud computing infrastructure, DevOps automation, Linux administration, networking, and Python. Currently completing my 8th-semester Cloud Support & Infrastructure internship at DBMares Private Limited, where I work on practical AWS labs, Docker containerization, and DNS/HTTPS troubleshooting. Reach out at rushiap8905@gmail.com.";

export type Education = { title: string; school: string; note?: string };

export const education: Education[] = [
  {
    title: "Bachelor of Technology (B.Tech) in Computer Engineering",
    school: "Silver Oak University, Ahmedabad, Gujarat",
    note: "Final Year / 8th Semester",
  },
  {
    title: "Higher Secondary & Secondary Schooling",
    school: "Shree Sardar Patel and Swami Vivekanand Primary and High School, Ahmedabad, Gujarat",
  },
];

export const CONTACT_LINE = "Open to Cloud Support, AWS & Infrastructure discussions.";

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Cloud Support & Infrastructure Intern",
    company: "DBMares Private Limited",
    period: "Dec 2026 – Present",
    summary:
      "Hands-on practical labs across AWS (EC2, VPC, S3, RDS, DynamoDB, IAM, ALB, ASG, CloudFormation, Route 53, CloudFront, Lambda, CloudWatch), Linux server administration, Docker containerization on WSL 2, and DNS/HTTPS diagnostics (nslookup, curl -I).",
    tags: ["AWS", "Linux", "Docker on WSL 2", "DNS/HTTPS"],
  },
  {
    role: "AI for Sustainability Virtual Intern",
    company: "1M1B with IBM SkillsBuild",
    period: "May 2026 – Jun 2026",
    summary: "Completed a sustainability-focused AI virtual internship project using IBM BOB.",
    tags: ["AI", "Sustainability", "IBM BOB"],
  },
  {
    role: "Cyber Security Intern",
    company: "Future Interns",
    period: "Dec 2025",
    summary:
      "Completed a one-month Cyber Security fellowship program (certificate issued Jan 2026).",
    tags: ["Cyber Security", "Fellowship"],
  },
  {
    role: "Cyber Security Intern",
    company: "Codec Technologies Pvt. Ltd.",
    period: "Nov 2025 – Dec 2025",
    summary:
      "Completed a one-month AICTE & ICAC approved Cyber Security internship (25 Nov – 25 Dec 2025).",
    tags: ["Cyber Security", "AICTE/ICAC"],
  },
  {
    role: "Cloud Computing Intern",
    company: "Codec Technologies Pvt. Ltd.",
    period: "Jul 2025 – Aug 2025",
    summary:
      "Architected a secure AWS VPC and built a Cloud Cost Optimization Dashboard using Grafana and the AWS Cost Explorer API.",
    tags: ["AWS VPC", "Grafana", "AWS Cost Explorer API"],
  },
];

export type ProjectCategory = "cloud" | "software";
export type ProjectFilter = "all" | ProjectCategory;

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cloud", label: "AWS / Cloud" },
  { id: "software", label: "Software / AI" },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  cloud: "AWS / Cloud",
  software: "Software / AI",
};

export type Project = {
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "InvenTrack",
    subtitle: "Full-Stack IT Asset & Subscription Management System",
    category: "software",
    description:
      "Authored an IEEE-formatted research paper and delivered the project presentation at Silver Oak University.",
    tags: ["Full-Stack", "IEEE Research Paper"],
  },
  {
    title: "Cloud Cost Optimization Dashboard",
    category: "cloud",
    description:
      "Built using the AWS Cost Explorer API and Grafana to visualize cloud spend and identify cost-saving opportunities.",
    tags: ["AWS Cost Explorer API", "Grafana"],
  },
  {
    title: "Face Detection Smart System",
    category: "software",
    description: "Real-time face detection web application built with Python and OpenCV.",
    tags: ["Python", "OpenCV"],
  },
];

export function toProjectFilter(value: string | undefined): ProjectFilter {
  return value === "cloud" || value === "software" ? value : "all";
}

export function filterProjects(filter: ProjectFilter): Project[] {
  return filter === "all" ? projects : projects.filter((p) => p.category === filter);
}

export type SkillGroupId = "cloud" | "systems" | "networking" | "programming";

export const skillGroups: { id: SkillGroupId; title: string; skills: string[] }[] = [
  {
    id: "cloud",
    title: "AWS & Cloud",
    skills: [
      "EC2",
      "S3",
      "VPC",
      "IAM",
      "RDS",
      "DynamoDB",
      "ELB/ALB",
      "Auto Scaling",
      "CloudFormation",
      "Route 53",
      "CloudFront",
      "Lambda",
      "CloudWatch",
    ],
  },
  {
    id: "networking",
    title: "Networking & Protocols",
    skills: [
      "DNS (A, CNAME)",
      "HTTP/HTTPS",
      "SSL/TLS Basics",
      "TCP/IP",
      "Security Groups",
      "nslookup",
      "curl",
    ],
  },
];

/** `certificateUrl` is set only for certificates the owner has uploaded. */
export type Certification = { name: string; tag: string; certificateUrl?: string };

export const certifications: Certification[] = [
  {
    name: "Programming in Java (Elite)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-programming-in-java.pdf",
  },
  {
    name: "Introduction to Internet of Things (Elite - 83%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-internet-of-thing.pdf",
  },
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    tag: "Amazon Web Services (AWS)",
    certificateUrl: "/certs/aws-academy-cloud-foundations.pdf",
  },
  {
    name: "Cloud Computing (NPTEL · 56%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-cloud-computing.pdf",
  },
  {
    name: "Data Structure and Algorithms using Java (NPTEL · 53%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-dsa-java.pdf",
  },
  {
    name: "Introduction to Algorithms and Analysis (NPTEL · 54%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-algorithms-analysis.pdf",
  },
  {
    name: "Theory of Computation (NPTEL · 52%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-theory-of-computation.pdf",
  },
  {
    name: "Cloud Computing Internship (Jul–Aug 2025)",
    tag: "Codec Technologies",
    certificateUrl: "/certs/codec-cloud-computing-internship.pdf",
  },
  {
    name: "Cyber Security Internship (Nov–Dec 2025)",
    tag: "Codec Technologies",
    certificateUrl: "/certs/codec-cyber-security-internship.pdf",
  },
  {
    name: "Cyber Security Internship (Dec 2025)",
    tag: "Future Interns",
    certificateUrl: "/certs/future-interns-cyber-security.pdf",
  },
  {
    name: "AI + Sustainability Virtual Internship (May 2026)",
    tag: "1M1B · IBM SkillsBuild",
    certificateUrl: "/certs/ibm-1m1b-ai-sustainability.pdf",
  },
  {
    name: "Treasure Hunt – Kalpvruksh 2.0",
    tag: "Silver Oak University",
    certificateUrl: "/certs/kalpvruksh-treasure-hunt.pdf",
  },
];

export const stats: Stat[] = [
  { kind: "count", value: 15, suffix: "+", label: "Hands-on AWS Labs" },
  { kind: "count", value: experiences.length, suffix: "", label: "Internships" },
  { kind: "count", value: certifications.length, suffix: "", label: "Certifications" },
  { kind: "text", text: "ap-south-1", label: "Region" },
];

export const FOOTER_TEXT = "© 2026 Rushi Patel · Cloud Support & Infrastructure";export const LINKEDIN_URL = "https://www.linkedin.com/in/rushi-patel-ce/";
export const EMAIL = "rushiap8905@gmail.com";

export const typingPhrases = [
  "AWS Cloud Infrastructure",
  "Linux & Docker Administration",
  "Networking & Cloud Troubleshooting",
] as const;

export type Stat =
  | { kind: "count"; value: number; suffix: string; label: string }
  | { kind: "text"; text: string; label: string };

export const HERO_BADGE = "Cloud Support & Infrastructure Intern";

export const ABOUT_BIO =
  "I'm a final-year B.Tech Computer Engineering student at Silver Oak University, Ahmedabad, focused on cloud computing infrastructure, DevOps automation, Linux administration, networking, and Python. Currently completing my 8th-semester Cloud Support & Infrastructure internship at DBMares Private Limited, where I work on practical AWS labs, Docker containerization, and DNS/HTTPS troubleshooting. Reach out at rushiap8905@gmail.com.";

export type Education = { title: string; school: string; note?: string };

export const education: Education[] = [
  {
    title: "Bachelor of Technology (B.Tech) in Computer Engineering",
    school: "Silver Oak University, Ahmedabad, Gujarat",
    note: "Final Year / 8th Semester",
  },
  {
    title: "Higher Secondary & Secondary Schooling",
    school: "Shree Sardar Patel and Swami Vivekanand Primary and High School, Ahmedabad, Gujarat",
  },
];

export const CONTACT_LINE = "Open to Cloud Support, AWS & Infrastructure discussions.";

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Cloud Support & Infrastructure Intern",
    company: "DBMares Private Limited",
    period: "Dec 2026 – Present",
    summary:
      "Hands-on practical labs across AWS (EC2, VPC, S3, RDS, DynamoDB, IAM, ALB, ASG, CloudFormation, Route 53, CloudFront, Lambda, CloudWatch), Linux server administration, Docker containerization on WSL 2, and DNS/HTTPS diagnostics (nslookup, curl -I).",
    tags: ["AWS", "Linux", "Docker on WSL 2", "DNS/HTTPS"],
  },
  {
    role: "AI for Sustainability Virtual Intern",
    company: "1M1B with IBM SkillsBuild",
    period: "May 2026 – Jun 2026",
    summary: "Completed a sustainability-focused AI virtual internship project using IBM BOB.",
    tags: ["AI", "Sustainability", "IBM BOB"],
  },
  {
    role: "Cyber Security Intern",
    company: "Future Interns",
    period: "Dec 2025",
    summary:
      "Completed a one-month Cyber Security fellowship program (certificate issued Jan 2026).",
    tags: ["Cyber Security", "Fellowship"],
  },
  {
    role: "Cyber Security Intern",
    company: "Codec Technologies Pvt. Ltd.",
    period: "Nov 2025 – Dec 2025",
    summary:
      "Completed a one-month AICTE & ICAC approved Cyber Security internship (25 Nov – 25 Dec 2025).",
    tags: ["Cyber Security", "AICTE/ICAC"],
  },
  {
    role: "Cloud Computing Intern",
    company: "Codec Technologies Pvt. Ltd.",
    period: "Jul 2025 – Aug 2025",
    summary:
      "Architected a secure AWS VPC and built a Cloud Cost Optimization Dashboard using Grafana and the AWS Cost Explorer API.",
    tags: ["AWS VPC", "Grafana", "AWS Cost Explorer API"],
  },
];

export type ProjectCategory = "cloud" | "software";
export type ProjectFilter = "all" | ProjectCategory;

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cloud", label: "AWS / Cloud" },
  { id: "software", label: "Software / AI" },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  cloud: "AWS / Cloud",
  software: "Software / AI",
};

export type Project = {
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "InvenTrack",
    subtitle: "Full-Stack IT Asset & Subscription Management System",
    category: "software",
    description:
      "Authored an IEEE-formatted research paper and delivered the project presentation at Silver Oak University.",
    tags: ["Full-Stack", "IEEE Research Paper"],
  },
  {
    title: "Cloud Cost Optimization Dashboard",
    category: "cloud",
    description:
      "Built using the AWS Cost Explorer API and Grafana to visualize cloud spend and identify cost-saving opportunities.",
    tags: ["AWS Cost Explorer API", "Grafana"],
  },
  {
    title: "Face Detection Smart System",
    category: "software",
    description: "Real-time face detection web application built with Python and OpenCV.",
    tags: ["Python", "OpenCV"],
  },
];

export function toProjectFilter(value: string | undefined): ProjectFilter {
  return value === "cloud" || value === "software" ? value : "all";
}

export function filterProjects(filter: ProjectFilter): Project[] {
  return filter === "all" ? projects : projects.filter((p) => p.category === filter);
}

export type SkillGroupId = "cloud" | "systems" | "networking" | "programming";

export const skillGroups: { id: SkillGroupId; title: string; skills: string[] }[] = [
  {
    id: "cloud",
    title: "AWS & Cloud",
    skills: [
      "EC2",
      "S3",
      "VPC",
      "IAM",
      "RDS",
      "DynamoDB",
      "ELB/ALB",
      "Auto Scaling",
      "CloudFormation",
      "Route 53",
      "CloudFront",
      "Lambda",
      "CloudWatch",
    ],
  },
  {
    id: "networking",
    title: "Networking & Protocols",
    skills: [
      "DNS (A, CNAME)",
      "HTTP/HTTPS",
      "SSL/TLS Basics",
      "TCP/IP",
      "Security Groups",
      "nslookup",
      "curl",
    ],
  },
];

/** `certificateUrl` is set only for certificates the owner has uploaded. */
export type Certification = { name: string; tag: string; certificateUrl?: string };

export const certifications: Certification[] = [
  {
    name: "Programming in Java (Elite)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-programming-in-java.pdf",
  },
  {
    name: "Introduction to Internet of Things (Elite - 83%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-internet-of-thing.pdf",
  },
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    tag: "Amazon Web Services (AWS)",
    certificateUrl: "/certs/aws-academy-cloud-foundations.pdf",
  },
  {
    name: "Cloud Computing (NPTEL · 56%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-cloud-computing.pdf",
  },
  {
    name: "Data Structure and Algorithms using Java (NPTEL · 53%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-dsa-java.pdf",
  },
  {
    name: "Introduction to Algorithms and Analysis (NPTEL · 54%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-algorithms-analysis.pdf",
  },
  {
    name: "Theory of Computation (NPTEL · 52%)",
    tag: "NPTEL",
    certificateUrl: "/certs/nptel-theory-of-computation.pdf",
  },
  {
    name: "Cloud Computing Internship (Jul–Aug 2025)",
    tag: "Codec Technologies",
    certificateUrl: "/certs/codec-cloud-computing-internship.pdf",
  },
  {
    name: "Cyber Security Internship (Nov–Dec 2025)",
    tag: "Codec Technologies",
    certificateUrl: "/certs/codec-cyber-security-internship.pdf",
  },
  {
    name: "Cyber Security Internship (Dec 2025)",
    tag: "Future Interns",
    certificateUrl: "/certs/future-interns-cyber-security.pdf",
  },
  {
    name: "AI + Sustainability Virtual Internship (May 2026)",
    tag: "1M1B · IBM SkillsBuild",
    certificateUrl: "/certs/ibm-1m1b-ai-sustainability.pdf",
  },
  {
    name: "Treasure Hunt – Kalpvruksh 2.0",
    tag: "Silver Oak University",
    certificateUrl: "/certs/kalpvruksh-treasure-hunt.pdf",
  },
];

export const stats: Stat[] = [
  { kind: "count", value: 15, suffix: "+", label: "Hands-on AWS Labs" },
  { kind: "count", value: experiences.length, suffix: "", label: "Internships" },
  { kind: "count", value: certifications.length, suffix: "", label: "Certifications" },
  { kind: "text", text: "ap-south-1", label: "Region" },
];

export const FOOTER_TEXT = "© 2026 Rushi Patel · Cloud Support & Infrastructure";
