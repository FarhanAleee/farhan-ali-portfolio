export const site = {
  name: "Farhan Ali", role: "AI Engineer", location: "Lahore, Pakistan",
  email: "farhanali.bscsf22@iba-suk.edu.pk", phone: "+92 312 3476832",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "", github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  summary: "Computer Science graduate from Sukkur IBA University building AI-powered applications with LLMs and Retrieval-Augmented Generation, backed by a data analytics foundation in Python, SQL and Power BI.",
};
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "SQL"] },
  { group: "AI & Machine Learning", items: ["Scikit-learn", "TensorFlow", "PyTorch", "LSTM", "GRU", "CNN", "Natural Language Processing", "Large Language Models"] },
  { group: "Generative AI & RAG", items: ["RAG", "LangChain", "LLM APIs", "Semantic Search", "Text Embeddings", "Prompt Engineering", "Document Question Answering"] },
  { group: "Backend & Applications", items: ["FastAPI", "RESTful APIs", "Streamlit", "PostgreSQL", "SQLite"] },
  { group: "Data Analytics", items: ["Pandas", "NumPy", "Matplotlib", "Power BI", "Tableau", "Data Cleaning", "Exploratory Data Analysis", "Dashboard Development"] },
  { group: "Computer Vision", items: ["Image Processing", "Feature Extraction", "CNN-Based Pattern Recognition", "Image Captioning"] },
  { group: "Engineering Tools & Concepts", items: ["Git", "GitHub", "Data Structures & Algorithms", "Object-Oriented Programming", "Probability & Statistics", "Model Evaluation"] },
];
export const jobs = [
  { role: "AI Engineer", org: "EverTrust Financials", when: "July 2026 – Present", tech: ["Python", "Machine Learning", "FastAPI", "RAG", "LLMs"], pts: ["Develop AI-driven solutions using Python, machine learning and generative AI for financial applications.", "Build and integrate LLM-powered applications, RAG pipelines and intelligent automation workflows.", "Develop scalable FastAPI backends that integrate AI models into real-world applications.", "Apply NLP, prompt engineering and model optimization to improve system performance and reliability."] },
  { role: "Junior AI Engineer", org: "Zoftwarebee Solutions", when: "June 2026 – November 2026", tech: ["Python", "LangChain", "FastAPI", "Embeddings"], pts: ["Developed AI-powered applications using Python, FastAPI and generative AI.", "Built RAG pipelines with document processing, text chunking, vector embeddings and semantic search.", "Integrated LLM APIs to generate context-aware responses grounded in retrieved documents.", "Developed RESTful APIs for AI model integration and contributed to testing, debugging and optimization."] },
  { role: "Artificial Intelligence Intern", org: "Euroshub", when: "June 2025 – July 2025", tech: ["Python", "Scikit-learn"], pts: ["Contributed to AI and machine learning projects using Python and Scikit-learn.", "Assisted with data preprocessing, model training, evaluation and performance optimization.", "Explored deep learning and practical generative AI applications."] },
  { role: "Data Analyst Intern", org: "Euroshub", when: "May 2024 – July 2024", tech: ["Power BI", "Tableau", "EDA"], pts: ["Performed data cleaning, transformation and exploratory analysis to identify business trends.", "Developed interactive dashboards and reports using Power BI and Tableau.", "Translated raw datasets into actionable insights through data visualization and reporting."] },
];
export type Project = { title: string; tag: string; blurb: string; tech: string[]; features: string[]; challenge: string; featured?: boolean };
export const projects: Project[] = [
  { title: "Multimodal AI Stock Predictor (MAISP)", tag: "Final year project", featured: true, blurb: "A multimodal stock trend prediction system that combines price, chart and financial sentiment signals in a unified pipeline.", tech: ["LSTM", "GRU", "CNN", "FinBERT", "PyTorch/TensorFlow"], features: ["LSTM/GRU time-series forecasting", "CNN-based OHLCV pattern analysis", "FinBERT-based financial sentiment analysis"], challenge: "Integrating numerical, visual and textual signals into a single prediction pipeline." },
  { title: "PDF RAG Chatbot", tag: "Generative AI", featured: true, blurb: "An AI-powered document question-answering chatbot that retrieves relevant PDF content and generates grounded responses.", tech: ["Python", "Streamlit", "PyMuPDF", "Sentence Transformers", "NumPy", "Gemini API", "SQLite"], features: ["PDF text extraction", "Overlapping text chunking", "Semantic retrieval", "Context-grounded answer generation", "SQLite conversation history"], challenge: "Keeping answers grounded in retrieved document context rather than unsupported model output." },
  { title: "Document Assistant Using LangChain", tag: "Generative AI", blurb: "A LangChain-based document assistant that processes documents, retrieves relevant text and generates context-aware answers.", tech: ["LangChain", "LLMs", "Semantic Search", "RAG"], features: ["Document processing", "Semantic retrieval", "RAG response generation"], challenge: "Retrieving relevant passages before generating a response." },
  { title: "Intelligent Knowledge Base Assistant", tag: "Concept", blurb: "A conceptual knowledge assistant for searching document collections and answering natural-language questions.", tech: ["Vector Embeddings", "Semantic Retrieval", "LLMs"], features: ["Natural-language document search", "Embedding-based retrieval", "LLM response generation"], challenge: "Applying semantic retrieval across document collections to support focused answers." },
  { title: "Image-to-Text Generator", tag: "Computer Vision + NLP", blurb: "An image-captioning system that combines CNN-based visual feature extraction with natural-language generation.", tech: ["CNN", "NLP", "Tokenization"], features: ["Visual feature extraction", "Natural-language caption generation", "Image preprocessing and model training"], challenge: "Connecting extracted visual features with a language model to produce useful descriptions." },
  { title: "Fake News Prediction System", tag: "NLP", blurb: "A machine learning classifier that uses textual features to classify news articles as real or fake.", tech: ["NLP", "Text Vectorization", "Machine Learning"], features: ["Text preprocessing", "Text vectorization", "Performance evaluation on held-out test data"], challenge: "Applying NLP preprocessing and evaluation to distinguish real and fake news articles." },
  { title: "Credit Card Fraud Detection", tag: "Machine Learning", blurb: "A machine learning model for identifying fraudulent credit card transactions in imbalanced data.", tech: ["Scikit-learn", "Pandas"], features: ["Class-imbalance handling", "Precision, recall and F1-score evaluation"], challenge: "Detecting rare fraudulent transactions while accounting for a heavily imbalanced dataset." },
  { title: "Social Media & Emotional Well-Being Analysis", tag: "Data Analysis", blurb: "An analysis of relationships between social media usage and emotional well-being using cleaned datasets and visualizations.", tech: ["Pandas", "Matplotlib"], features: ["Dataset cleaning", "Behavioral pattern visualization", "Insight-focused reporting"], challenge: "Transforming survey-style data into clear, understandable behavioral insights." },
];
export const certs = [
  ["Google Data Analytics", "Google", "May 2026"],
  ["Generative AI Workshop", "Issuer not stated in resume", "Feb 2026"],
  ["Workshop on Latest Trends in Applied Computer Science", "Issuer not stated in resume", "Feb 2026"],
  ["Introduction to Prompt Engineering for Generative AI", "LinkedIn Learning", "Oct 2024"],
  ["The Non-Technical Skills of Effective Data Scientists", "LinkedIn Learning", "Sep 2024"],
  ["Google Essentials: Prompt Engineering", "Google", "Jul 2024"],
  ["Python for Data Science, AI, and Development", "Coursera", "Jun 2024"],
];
export const ragSteps = [
  ["Ingest", "PDF or text is loaded and cleaned (PyMuPDF)."],
  ["Chunk", "Text is split into overlapping chunks so context isn't cut mid-thought."],
  ["Embed", "Each chunk becomes a vector with a sentence-embedding model."],
  ["Retrieve", "The question is embedded; the closest chunks are found by semantic search."],
  ["Generate", "The LLM answers using only the retrieved context, then history is saved."],
];
