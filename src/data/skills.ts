export type SkillMaturity = "Production" | "Hands-on" | "Exploring & Building";

export interface SkillItem {
  name: string;
  maturity: SkillMaturity;
  usage: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    subtitle: "Core server-side languages, frameworks, and API design",
    accent: "blue",
    skills: [
      {
        name: "PHP",
        maturity: "Production",
        usage:
          "Primary backend language for building business logic and tax compliance services at IRIS Software Group.",
      },
      {
        name: "Laravel",
        maturity: "Production",
        usage:
          "Structuring RESTful services, domain models, middleware, and maintainable backend modules.",
      },
      {
        name: "JavaScript",
        maturity: "Production",
        usage:
          "Building interactive frontend components and integrating backend APIs for web workflows.",
      },
      {
        name: "Python",
        maturity: "Hands-on",
        usage:
          "Scripting, data processing, AI/ML experimentation, and building FastAPI-based AI service prototypes.",
      },
      {
        name: "REST APIs",
        maturity: "Production",
        usage:
          "Designing clean request/response contracts, validation layers, and service-to-service integrations.",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    subtitle: "AWS serverless architecture, IaC, containers, and CI/CD",
    accent: "sky",
    skills: [
      {
        name: "AWS Lambda",
        maturity: "Production",
        usage:
          "Running event-driven serverless functions for decoupled backend processing.",
      },
      {
        name: "AWS SQS",
        maturity: "Production",
        usage:
          "Reliable message queueing and asynchronous job buffering between distributed components.",
      },
      {
        name: "AWS EventBridge",
        maturity: "Production",
        usage:
          "Routing domain events across serverless services with rule-based event orchestration.",
      },
      {
        name: "AWS IAM",
        maturity: "Production",
        usage:
          "Configuring least-privilege roles, policies, and secure service permissions across AWS.",
      },
      {
        name: "AWS EC2",
        maturity: "Production",
        usage:
          "Managing compute instances and server environments supporting web and backend workloads.",
      },
      {
        name: "AWS S3",
        maturity: "Production",
        usage:
          "Storing, versioning, and retrieving application assets and document payloads securely.",
      },
      {
        name: "Docker",
        maturity: "Production",
        usage:
          "Containerizing services for consistent local development, testing, and deployment parity.",
      },
      {
        name: "Terraform",
        maturity: "Production",
        usage:
          "Defining and managing reproducible AWS cloud infrastructure as declarative code.",
      },
      {
        name: "CI/CD",
        maturity: "Production",
        usage:
          "Automating test execution, build validation, and release pipelines in TeamCity.",
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Data science libraries, neural networks, and model foundations",
    accent: "indigo",
    skills: [
      {
        name: "Python",
        maturity: "Hands-on",
        usage:
          "Core ecosystem language for numerical computing, ML pipelines, and deep learning.",
      },
      {
        name: "NumPy",
        maturity: "Exploring & Building",
        usage:
          "Vectorized array operations, linear algebra primitives, and tensor foundations.",
      },
      {
        name: "Pandas",
        maturity: "Exploring & Building",
        usage:
          "Structured dataset inspection, cleaning, feature preparation, and exploratory analysis.",
      },
      {
        name: "SciPy",
        maturity: "Exploring & Building",
        usage:
          "Scientific computing routines, optimization, and statistical utilities.",
      },
      {
        name: "Matplotlib",
        maturity: "Exploring & Building",
        usage:
          "Visualizing distributions, training curves, and model evaluation metrics.",
      },
      {
        name: "Machine Learning",
        maturity: "Exploring & Building",
        usage:
          "Supervised/unsupervised algorithms, evaluation metrics, and generalization fundamentals.",
      },
      {
        name: "Deep Learning",
        maturity: "Exploring & Building",
        usage:
          "Backpropagation, optimization, regularization, and neural network architectures.",
      },
      {
        name: "PyTorch",
        maturity: "Exploring & Building",
        usage:
          "Building, training, and experimenting with neural network modules and tensor graphs.",
      },
      {
        name: "Transformer Architecture",
        maturity: "Exploring & Building",
        usage:
          "Studying self-attention, positional encoding, tokenization, and decoder-only LLM mechanics.",
      },
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    subtitle: "LLM application engineering, RAG, and agentic orchestration",
    accent: "cyan",
    skills: [
      {
        name: "LLMs",
        maturity: "Exploring & Building",
        usage:
          "Understanding context windows, inference trade-offs, structured outputs, and reasoning behavior.",
      },
      {
        name: "Prompt Engineering",
        maturity: "Exploring & Building",
        usage:
          "Designing deterministic system prompts, few-shot templates, and grounded response constraints.",
      },
      {
        name: "OpenAI API",
        maturity: "Exploring & Building",
        usage:
          "Integrating chat completions, embeddings, and tool-calling endpoints into Python services.",
      },
      {
        name: "Ollama",
        maturity: "Exploring & Building",
        usage:
          "Running local open-weight LLMs for private experimentation, latency testing, and prototyping.",
      },
      {
        name: "RAG",
        maturity: "Exploring & Building",
        usage:
          "Implementing document chunking, semantic retrieval, and grounded context injection pipelines.",
      },
      {
        name: "LangChain",
        maturity: "Exploring & Building",
        usage:
          "Composing document loaders, vector retrievers, and modular LLM orchestration chains.",
      },
      {
        name: "LangGraph",
        maturity: "Exploring & Building",
        usage:
          "Building stateful, multi-step agent graphs with controlled routing and tool execution.",
      },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Version control, CI tooling, issue tracking, and AI-assisted IDEs",
    accent: "slate",
    skills: [
      {
        name: "Git",
        maturity: "Production",
        usage:
          "Branching strategies, rebasing, conflict resolution, and clean commit histories.",
      },
      {
        name: "GitHub",
        maturity: "Hands-on",
        usage:
          "Hosting personal engineering projects, pull requests, and open-source learning repositories.",
      },
      {
        name: "Bitbucket",
        maturity: "Production",
        usage:
          "Enterprise source control and peer code review workflows across engineering teams.",
      },
      {
        name: "TeamCity",
        maturity: "Production",
        usage:
          "Continuous integration builds, automated checks, and deployment pipeline monitoring.",
      },
      {
        name: "Jira",
        maturity: "Production",
        usage:
          "Sprint planning, ticket triage, requirement tracking, and release coordination.",
      },
      {
        name: "Cursor",
        maturity: "Hands-on",
        usage:
          "AI-native code navigation, rapid prototyping, and assisted refactoring workflows.",
      },
      {
        name: "Visual Studio Code",
        maturity: "Production",
        usage:
          "Daily multi-language development, debugging, and extension-driven workflows.",
      },
    ],
  },
];
