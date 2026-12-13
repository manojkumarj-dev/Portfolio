export interface ArchitectureNode {
  layer: string;
  component: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: "Proposed Concept" | "In Progress" | "Completed";
  description: string;
  problemStatement: string;
  solution: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  screenshotUrl?: string | null;
}

/**
 * Modular projects configuration.
 * Update status, githubUrl, liveDemoUrl, and descriptions as repositories are published.
 */
export const projects: ProjectItem[] = [
  {
    id: "document-intelligence-platform",
    number: "01",
    title: "AI-Powered Document Intelligence Platform",
    category: "Generative AI / LLM",
    status: "Proposed Concept",
    description:
      "An AI-powered application concept designed to ingest unstructured documents, retrieve semantically relevant passages, and generate grounded, contextual answers using Large Language Models and Retrieval-Augmented Generation.",
    problemStatement:
      "Teams working with dense technical, financial, or regulatory PDFs spend significant time manually searching across long documents where keyword search misses semantic intent and standard LLM prompts lack source grounding.",
    solution:
      "A modular RAG pipeline exposed via a FastAPI service that parses and chunks documents, generates dense vector embeddings, indexes them in a vector store, and retrieves top-k context passages with source citations for LLM synthesis.",
    architectureSummary:
      "FastAPI Ingestion & Query API -> Document Parser & Semantic Chunker -> Embedding Model -> Vector Database -> Top-K Context Retriever -> Prompt Builder & LLM API.",
    architectureNodes: [
      {
        layer: "API Layer",
        component: "FastAPI Service",
        detail: "Handles document upload, async ingestion triggers, and query endpoints.",
      },
      {
        layer: "Indexing Pipeline",
        component: "Chunking & Embeddings",
        detail: "Splits documents with overlap and converts chunks into dense vector representations.",
      },
      {
        layer: "Storage",
        component: "Vector Database",
        detail: "Stores embeddings alongside document metadata for filtered similarity search.",
      },
      {
        layer: "Generation",
        component: "RAG + LLM API",
        detail: "Injects retrieved chunks into structured prompts to produce cited answers.",
      },
    ],
    technologies: [
      "Python",
      "LLM APIs",
      "Embeddings",
      "Vector Database",
      "RAG",
      "FastAPI",
    ],
    keyFeatures: [
      "Multi-document ingestion and metadata-aware chunking strategy",
      "Semantic similarity retrieval paired with citation tracking",
      "Hallucination-resistant prompt templates enforcing source grounding",
      "Clean REST API design ready for containerized cloud deployment",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: "intelligent-knowledge-assistant",
    number: "02",
    title: "Intelligent Knowledge Assistant",
    category: "AI / RAG",
    status: "Proposed Concept",
    description:
      "A conversational knowledge assistant concept enabling users to upload internal documents and query their content naturally through multi-turn, context-aware Retrieval-Augmented Generation.",
    problemStatement:
      "Static knowledge bases and scattered markdown or PDF notes make onboarding and day-to-day technical lookup slow, especially when follow-up questions depend on prior conversation context.",
    solution:
      "A LangChain-orchestrated conversational RAG system that maintains session memory, reformulates follow-up queries for accurate vector retrieval, and synthesizes concise answers directly from uploaded knowledge sources.",
    architectureSummary:
      "Document Uploader -> LangChain Loaders & Splitters -> Vector Store -> Conversational Retrieval Chain (Memory + Query Rewrite) -> LLM Response Stream.",
    architectureNodes: [
      {
        layer: "Ingestion",
        component: "Document Loaders",
        detail: "Extracts clean text and section structure from user-uploaded files.",
      },
      {
        layer: "Memory & Rewrite",
        component: "Query Contextualizer",
        detail: "Rewrites follow-up questions using chat history before retrieval.",
      },
      {
        layer: "Retrieval",
        component: "Vector Search",
        detail: "Fetches relevant knowledge snippets scoped to the active workspace.",
      },
      {
        layer: "Orchestration",
        component: "LangChain + LLM",
        detail: "Streams grounded conversational responses back to the user.",
      },
    ],
    technologies: [
      "Python",
      "LangChain",
      "LLM APIs",
      "Vector Database",
      "RAG",
    ],
    keyFeatures: [
      "Conversational memory with context-aware follow-up query reformulation",
      "Modular LangChain retriever and prompt orchestration pipeline",
      "Transparent source snippet previews alongside assistant replies",
      "Configurable model provider layer for cloud APIs or local Ollama testing",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: "cloud-backend-application",
    number: "03",
    title: "Cloud-Based Backend Application",
    category: "Backend / Cloud Engineering",
    status: "Proposed Concept",
    description:
      "A reference backend architecture demonstrating clean REST API development, S3 object handling, asynchronous queue-driven processing, and AWS serverless execution packaged with Docker.",
    problemStatement:
      "Synchronous HTTP APIs degrade quickly under heavy I/O or batch-processing workloads, coupling user-facing request latency to slow downstream operations.",
    solution:
      "An event-driven Laravel backend paired with AWS S3 for payload storage, SQS for decoupled task buffering, and AWS Lambda workers for scalable asynchronous execution—containerized for reproducible deployment.",
    architectureSummary:
      "Laravel REST API (Docker) -> S3 Pre-signed/Object Storage -> AWS SQS Queue -> AWS Lambda Worker -> Persistent Status & Webhook/Result Store.",
    architectureNodes: [
      {
        layer: "Core API",
        component: "PHP / Laravel",
        detail: "Validates requests, enforces auth, and emits asynchronous processing jobs.",
      },
      {
        layer: "Storage",
        component: "AWS S3",
        detail: "Stores uploaded files and processed artifacts with lifecycle policies.",
      },
      {
        layer: "Messaging",
        component: "AWS SQS",
        detail: "Decouples API ingestion from worker throughput with dead-letter handling.",
      },
      {
        layer: "Compute & Ops",
        component: "AWS Lambda + Docker",
        detail: "Executes scalable background workers with consistent container packaging.",
      },
    ],
    technologies: [
      "PHP",
      "Laravel",
      "AWS Lambda",
      "AWS SQS",
      "AWS S3",
      "Docker",
    ],
    keyFeatures: [
      "Clean Laravel REST API with request validation and job status tracking",
      "Non-blocking asynchronous job dispatch over AWS SQS with DLQ resilience",
      "Serverless worker processing triggered cleanly from queue messages",
      "Dockerized local/staging setup mirroring production cloud topology",
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
];
