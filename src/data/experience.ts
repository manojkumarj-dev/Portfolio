export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  durationBadge: string;
  projectContext: string;
  projectDescription: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "iris-software-group",
    company: "IRIS Software Group",
    role: "Software Engineer Associate",
    location: "Chennai, India",
    period: "June 2024 – Present",
    durationBadge: "Current Role · 2.6+ Yrs Total Experience",
    projectContext: "IRIS Elements – Taxfiler",
    projectDescription:
      "Contributing to cloud-based UK tax filing and accounting software solutions, developing reliable backend services, event-driven cloud integrations, and modern web workflows.",
    responsibilities: [
      "Backend application development using PHP and Laravel to implement core tax and accounting business workflows.",
      "Frontend feature implementation and client-side interactivity using JavaScript.",
      "Designing and maintaining AWS serverless workflows integrating AWS Lambda, SQS, and EventBridge for asynchronous processing.",
      "Managing cloud resources, permissions, compute, and object storage across AWS IAM, EC2, and S3.",
      "Infrastructure-as-Code provisioning and environment consistency with Terraform.",
      "Containerizing application services and local development workflows using Docker.",
      "Supporting automated CI/CD build and deployment pipelines via TeamCity and source control workflows with Bitbucket.",
      "Collaborating with cross-functional engineering and product teams through Jira sprint and code review workflows.",
    ],
    technologies: [
      "PHP",
      "Laravel",
      "JavaScript",
      "AWS Lambda",
      "AWS SQS",
      "AWS EventBridge",
      "AWS IAM",
      "AWS EC2",
      "AWS S3",
      "Terraform",
      "Docker",
      "TeamCity",
      "Bitbucket",
      "Jira",
    ],
  },
];
