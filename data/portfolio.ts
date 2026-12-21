export const portfolio = {
  name: "Astin Rodrigues",

  logo: "AR.dev",

  title: "AI & Full Stack Developer",

  roles: [
    "AI/ML Developer",
    "Generative AI Developer",
    "Python Developer",
    "Full Stack Developer",
    "Prompt Engineer",
    "Data Analyst",
  ],

  description:
    "MCA graduate specializing in Generative AI, Python and full-stack development. I build AI agents, RAG-based applications and web platforms that solve real-world problems.",

  about:
    "I build tools that help people find information and learn from it. In HealthMate AI, I used LangGraph to connect answers to PDF pages and web sources. At RDL Technologies, I worked with business data, turning raw records into dashboards and reports for team discussions.",

  location: "India",

  availability: "Open to Work",

  github: "https://github.com/Astinr",

  linkedin: "https://www.linkedin.com/in/astin-rodrigues",

  email: "astinrodrigues7@gmail.com",

  resume: "/resume.pdf",

  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Agentic AI",
    "Full Stack Development",
    "Python Development",
    "Data Analytics",
    "Automation",
  ],

  // TECHNICAL SKILLS

  skills: [
    {
      category: "Programming",
      technologies: [
        "Python",
        "JavaScript",
        "C++",
        "PHP",
        "SQL",
      ],
    },

    {
      category: "Artificial Intelligence",
      technologies: [
        "Machine Learning",
        "Generative AI",
        "LLMs",
        "RAG",
        "Agentic AI",
        "Prompt Engineering",
        "OpenAI Embeddings",
      ],
    },

    {
      category: "AI Frameworks & APIs",
      technologies: [
        "LangChain",
        "LangGraph",
        "Scikit-learn",
        "Gemini API",
        "Groq API",
        "Tavily",
      ],
    },

    {
      category: "Web & Mobile Development",
      technologies: [
        "HTML",
        "CSS",
        "React.js",
        "React Native",
        "Expo",
        "Flask",
        "FastAPI",
        "REST APIs",
        "Pydantic",
      ],
    },

    {
      category: "Databases & Platforms",
      technologies: [
        "PostgreSQL",
        "SQLite",
        "Pinecone",
        "Drizzle ORM",
        "Firebase",
        "Clerk",
      ],
    },

    {
      category: "Data Analytics",
      technologies: [
        "Excel",
        "Power BI",
        "Tableau",
        "Matplotlib",
        "Data Cleaning",
        "EDA",
        "Data Visualization",
        "Statistical Analysis",
        "Data Modeling",
        "Trend Analysis",
        "Reporting",
      ],
    },
  ],

  // EDUCATION

  education: [
    {
      degree: "Master of Computer Applications",

      shortName: "MCA",

      institution:
        "St. Aloysius Institute of Management and Information Technology",

      duration: "2024 – 2026",

      location: "Mangalore, India",

      percentage: "71%",

      description:
        "Master's degree in Computer Applications with interests in artificial intelligence, software development and modern computing technologies.",
    },

    {
      degree: "Bachelor of Computer Applications",

      shortName: "BCA",

      institution:
        "Padua College of Commerce and Management",

      duration: "2021 – 2024",

      location: "Mangalore, India",

      percentage: "76%",

      description:
        "Bachelor's degree in Computer Applications.",
    },
  ],

  // INTERNSHIP EXPERIENCE

  experience: [
    {
      company: "RDL Technologies Private Ltd",

      role: "Full Stack Developer & Data Analytics Intern",

      duration: "Jan 2026 – Jun 2026",

      location: "Mangalore, India",

      type: "Internship",

      responsibilities: [
        "Collected and cleaned business records, then used exploratory analysis to identify trends and unusual values.",
        "Built dashboards in Power BI and Tableau and created charts with Python and Excel to show patterns in the data.",
        "Summarized statistical findings and trends in reports for team discussions about business decisions.",
      ],

      technologies: [
        "Python",
        "Excel",
        "Power BI",
        "Tableau",
        "Data Analytics",
        "EDA",
      ],
    },
  ],

  // FEATURED PROJECTS

  projects: [
    {
      id: 1,

      title: "HealthMate AI",

      subtitle: "Agentic Medical Chatbot",

      category: "Generative AI",

      year: "2026",

      featured: true,
      problem: "Medical references are spread across long PDFs and web pages. Students need to trace an answer back to its source.",
      contribution: "I connected LangGraph and FastAPI to Pinecone search, added a web search fallback, and surfaced PDF page numbers and web links alongside answers.",
      scope: "Searches up to 5 PDF passages per query and filters out low-scoring matches.",

      description:
        "An agentic medical education chatbot that uses retrieval-augmented generation to retrieve relevant medical information from PDF documents and web sources, with source citations.",

      features: [
        "Agentic RAG pipeline using LangGraph",
        "PDF ingestion and document chunking",
        "Vector search using Pinecone",
        "OpenAI embeddings",
        "Tavily web search fallback",
        "Image uploads and camera capture",
        "Voice input and audio transcription",
        "Text-to-speech playback",
        "PDF and web source citations",
        "Conversation state management using SQLite",
        "FastAPI backend with Pydantic validation",
      ],

      technologies: [
        "Python",
        "FastAPI",
        "LangGraph",
        "RAG",
        "Pinecone",
        "OpenAI",
        "Tavily",
        "SQLite",
        "PyMuPDF",
        "Pydantic",
        "JavaScript",
      ],

      image: "",

      github: "https://github.com/Astinr/Agentic-AI-Medical-Chatbot",

      demo: "",
    },

    {
      id: 2,

      title: "AI Course Generator",

      subtitle: "AI-Powered Learning Platform",

      category: "Full Stack & AI",

      year: "2024",

      featured: false,
      problem: "Learners have to turn a broad topic into a realistic study plan and find relevant videos for each chapter.",
      contribution: "I built the course setup flow, connected Gemini and Groq for chapter generation, and integrated YouTube resources with saved courses.",
      scope: "Supports 3 difficulty levels, 3 duration options, and a custom chapter count.",

      description:
        "A full-stack AI application that generates personalized educational courses based on user-selected chapters and course duration, with AI-generated content and integrated learning resources.",

      features: [
        "Personalized AI course generation",
        "Chapter-wise content generation",
        "Gemini and Groq API integration",
        "AI API fallback mechanism",
        "YouTube video integration",
        "User authentication using Clerk",
        "PostgreSQL database management",
        "Drizzle ORM integration",
        "Firebase image storage",
      ],

      technologies: [
        "Gemini API",
        "Groq API",
        "PostgreSQL",
        "Drizzle ORM",
        "Clerk",
        "Firebase",
        "YouTube API",
      ],

      image: "",

      github:
        "https://github.com/Astinr/AI-Course-Generator",

      demo: "",
    },

    {
      id: 3,

      title: "Product Recommendation Analysis System",

      subtitle: "Personalized Product Recommendations",

      category: "Recommendation Systems",

      year: "May 2026",

      featured: false,
      problem: "Shoppers browsing a large catalog need suggestions that reflect their interests and past purchases.",
      contribution: "I combined customer interests, ratings, purchases, and browsing activity to personalize suggestions and built an admin dashboard for managing products.",
      scope: "Uses 4 types of customer activity and preferences.",

      description:
        "A web-based product recommendation application that analyzes customer interests, ratings, purchases and browsing activity to deliver personalized product suggestions.",

      features: [
        "Personalized product recommendations",
        "Customer preference analysis",
        "Purchase history analysis",
        "Browsing activity analysis",
        "Customer rating analysis",
        "Admin dashboard",
        "Product management",
      ],

      technologies: [],

      image: "",

      github: "",

      demo: "",
    },
  ],

  // CERTIFICATIONS

  certifications: [
    {
      id: 1,

      title: "Artificial Intelligence",

      organization: "NPTEL",

      date: "October 2025",

      credential: "",
    },

    {
      id: 2,

      title: "Cloud Security Fundamentals",

      organization: "Palo Alto Networks",

      date: "October 2024",

      credential: "",
    },

    {
      id: 3,

      title: "Cisco Certified IT Essentials",

      organization: "KGTTI, Mangalore",

      date: "June 2023",

      credential: "",
    },
  ],

  // MULTIPLE RESUMES

  resumes: [
    {
      title: "General Resume",

      description:
        "Comprehensive overview of my technical skills, projects, education and experience.",

      file: "/resumes/general.pdf",
    },

    {
      title: "AI/ML Developer Resume",

      description:
        "Focused on Artificial Intelligence, Generative AI, LLMs, RAG and intelligent applications.",

      file: "/resumes/ai-ml.pdf",
    },

    {
      title: "Python Developer Resume",

      description:
        "Focused on Python programming, backend development, APIs and database management.",

      file: "/resumes/python.pdf",
    },

    {
      title: "Full Stack Developer Resume",

      description:
        "Focused on frontend development, backend APIs, databases and full-stack applications.",

      file: "/resumes/fullstack.pdf",
    },
  ],
};