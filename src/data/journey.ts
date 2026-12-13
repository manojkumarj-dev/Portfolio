export interface RoadmapStage {
  stage: string;
  title: string;
  statusLabel: string;
  summary: string;
  topics: {
    name: string;
    detail: string;
  }[];
}

export const aiRoadmapStages: RoadmapStage[] = [
  {
    stage: "01",
    title: "AI & ML Foundations",
    statusLabel: "Active Study & Practice",
    summary:
      "Building strong mathematical, data manipulation, and classical machine learning intuition in Python.",
    topics: [
      {
        name: "Python for AI",
        detail: "Vectorized computation, clean data pipelines, and numerical tooling with NumPy & Pandas.",
      },
      {
        name: "Machine Learning",
        detail: "Regression, classification, evaluation metrics, bias-variance trade-offs, and feature engineering.",
      },
      {
        name: "Deep Learning",
        detail: "Neural network layers, activation functions, backpropagation, and gradient-based optimization.",
      },
      {
        name: "PyTorch",
        detail: "Tensor operations, autograd mechanics, custom Dataset/DataLoader pipelines, and training loops.",
      },
    ],
  },
  {
    stage: "02",
    title: "Transformers & LLM Core",
    statusLabel: "Conceptual & Applied Focus",
    summary:
      "Understanding how modern foundation models process tokens, attend over context, and respond to prompts.",
    topics: [
      {
        name: "Transformer Architecture",
        detail: "Self-attention mechanisms, multi-head projections, positional encodings, and decoder blocks.",
      },
      {
        name: "Large Language Models",
        detail: "Tokenization, context windows, sampling parameters, and model capability trade-offs.",
      },
      {
        name: "Prompt Engineering",
        detail: "System instructions, structured output formatting, few-shot patterns, and grounding constraints.",
      },
      {
        name: "LLM APIs",
        detail: "Integrating OpenAI APIs and local Ollama runtimes with streaming, retries, and tool calling.",
      },
    ],
  },
  {
    stage: "03",
    title: "RAG & Agentic Systems",
    statusLabel: "Architecture & Prototyping",
    summary:
      "Connecting models to external knowledge bases, stateful graphs, and structured tool protocols.",
    topics: [
      {
        name: "Embeddings",
        detail: "Dense semantic vector representations for measuring conceptual similarity across text.",
      },
      {
        name: "Vector Databases",
        detail: "Indexing, similarity search (cosine/ANN), and metadata filtering for knowledge retrieval.",
      },
      {
        name: "Retrieval-Augmented Generation",
        detail: "Chunking, hybrid retrieval, context assembly, and citation-grounded generation.",
      },
      {
        name: "LangChain",
        detail: "Modular document loaders, text splitters, retrievers, and composable inference chains.",
      },
      {
        name: "LangGraph",
        detail: "Stateful multi-step graphs, conditional edges, and human-in-the-loop agent control flow.",
      },
      {
        name: "AI Agents",
        detail: "Tool-using reasoning loops, planning patterns, and bounded autonomous task execution.",
      },
      {
        name: "MCP",
        detail: "Model Context Protocol patterns for standardized tool, prompt, and data-source exposure.",
      },
    ],
  },
  {
    stage: "04",
    title: "Production AI Engineering",
    statusLabel: "Cloud & Backend Bridge",
    summary:
      "Bridging my production backend and AWS cloud experience into deployable, observable AI services.",
    topics: [
      {
        name: "FastAPI",
        detail: "High-performance async Python APIs with Pydantic validation and streaming endpoints.",
      },
      {
        name: "Docker",
        detail: "Production-tested container packaging applied to reproducible Python & AI microservices.",
      },
      {
        name: "AWS Deployment",
        detail: "Applying hands-on AWS Lambda, SQS, S3, EC2, IAM, and Terraform skills to AI workloads.",
      },
    ],
  },
];

export interface DSATopic {
  name: string;
  focus: string;
}

export const dsaTopics: DSATopic[] = [
  { name: "Arrays", focus: "Two pointers, sliding window, prefix sums" },
  { name: "Searching", focus: "Linear scans, boundary conditions, hash lookups" },
  { name: "Sorting", focus: "Merge sort, quicksort partitioning, custom comparators" },
  { name: "Recursion", focus: "Base cases, call stack tracing, backtracking" },
  { name: "Binary Search", focus: "Search space reduction & monotonic predicates" },
  { name: "Linked Lists", focus: "Fast/slow pointers, in-place reversal, cycle detection" },
  { name: "Trees", focus: "DFS/BFS traversals, BST invariants, height & LCA" },
  { name: "Graphs", focus: "Adjacency lists, BFS shortest path, topological order" },
  { name: "Dynamic Programming", focus: "Memoization, tabulation, overlapping subproblems" },
];
