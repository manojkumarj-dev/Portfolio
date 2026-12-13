export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface ProfileData {
  name: string;
  initials: string;
  headline: string;
  subheadline: string;
  title: string;
  roles: string[];
  experienceYears: string;
  currentCompany: string;
  currentRole: string;
  location: string;
  availability: string;
  availabilityBadge: string;
  summary: string[];
  aboutParagraphs: string[];
  education: {
    degree: string;
    field: string;
    note: string;
  };
  github: {
    username: string;
    url: string;
    isConfigured: boolean;
  };
  social: {
    email: SocialLink;
    linkedin: SocialLink;
    github: SocialLink;
    leetcode: SocialLink;
    dsaRepo: SocialLink;
  };
  resume: {
    filePath: string;
    fileName: string;
    lastUpdated: string;
  };
  metrics: {
    pullRequests: string;
    githubContributions: string;
    yearsExperience: string;
  };
}

/**
 * Central profile configuration.
 * Update placeholder URLs, GitHub username, and email here without modifying components.
 */
export const profile: ProfileData = {
  name: "Manoj Kumar",
  initials: "MK",
  headline: "Building Scalable Software. Exploring Intelligent Systems.",
  subheadline:
    "I'm Manoj Kumar, a Software Engineer specializing in backend development and cloud-based applications, with a growing focus on AI and Generative AI engineering.",
  title: "Software Engineer | Backend & Cloud Engineering | AI/GenAI Enthusiast",
  roles: [
    "Software Engineer",
    "Backend Engineering",
    "Cloud & AWS",
    "AI / GenAI Engineering",
  ],
  experienceYears: "2.6+ Years",
  currentCompany: "IRIS Software Group",
  currentRole: "Software Engineer Associate",
  location: "Chennai, Tamil Nadu, India",
  availability: "Open to opportunities in Chennai, Hybrid & Remote (India)",
  availabilityBadge: "Open to Backend, Cloud & AI Engineering Roles",
  summary: [
    "Software Engineer with 2.6+ years of professional experience in software development, backend engineering, and cloud-based application architecture.",
    "Currently at IRIS Software Group, building and maintaining UK-focused tax filing and accounting software solutions on AWS.",
    "Expanding deep technical expertise across Machine Learning, Large Language Models, Retrieval-Augmented Generation (RAG), and AI-powered backend systems.",
  ],
  aboutParagraphs: [
    "Over the past 2.6+ years as a Software Engineer, I have focused on building reliable, maintainable backend systems and cloud-native workflows that serve real-world business operations.",
    "At IRIS Software Group in Chennai, I work as a Software Engineer Associate contributing to IRIS Elements – Taxfiler, a cloud-based UK tax filing and accounting platform. My day-to-day work spans backend application development in PHP and Laravel, frontend integration in JavaScript, and serverless cloud engineering on AWS using Lambda, SQS, EventBridge, IAM, EC2, and S3—supported by Terraform, Docker, TeamCity CI/CD, Bitbucket, and Jira.",
    "Alongside my core backend and cloud responsibilities, I am actively building depth in Artificial Intelligence and Generative AI—studying Python for AI, Machine Learning, Deep Learning with PyTorch, Transformer architectures, LLM APIs, RAG pipelines, LangChain, and LangGraph. My goal is to combine strong production backend and cloud engineering foundations with modern AI systems engineering.",
  ],
  education: {
    degree: "Bachelor of Engineering / Technology",
    field: "Computer Science & Engineering",
    note: "Foundations in Data Structures, Algorithms, Operating Systems, and Distributed Computing.",
  },
  github: {
    username: "manojkumarj-dev",
    url: "https://github.com/manojkumarj-dev",
    isConfigured: true,
  },
  social: {
    email: {
      label: "Email",
      href: "mailto:manojkumar.eng@example.com",
      handle: "manojkumar.eng@example.com",
      isPlaceholder: true,
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com",
      handle: "linkedin.com/in/manoj-kumar",
      isPlaceholder: true,
    },
    github: {
      label: "GitHub",
      href: "https://github.com/manojkumarj-dev",
      handle: "github.com/manojkumarj-dev",
      isPlaceholder: false,
    },
    leetcode: {
      label: "LeetCode",
      href: "https://leetcode.com",
      handle: "leetcode.com/manojkumar",
      isPlaceholder: true,
    },
    dsaRepo: {
      label: "DSA Solutions Repository",
      href: "https://github.com",
      handle: "github.com/manojkumar/dsa-solutions",
      isPlaceholder: true,
    },
  },
  resume: {
    filePath: "/resume/Manoj_Kumar_Resume.pdf",
    fileName: "Manoj_Kumar_Resume.pdf",
    lastUpdated: "2026",
  },
  metrics: {
    pullRequests: "200+",
    githubContributions: "600+",
    yearsExperience: "2.6+",
  },
};
