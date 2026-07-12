export const personalInfo = {
  name: "Arjun S Nair",
  email: "nair.arjuns521@gmail.com",
  phone: "+91 89211 39403",
  bio: "I'm studying Cyber Forensics and Information Security (M.Tech) and love exploring how computers work under the hood. Whether I'm building conversational AI or writing my own operating system, I'm always looking for ways to make software faster and more secure.",
  tagline: "Securing systems. Compiling intelligence.",
  status: "Ongoing M.Tech in Cyber Forensics & Information Security"
};

export const experience = [
  {
    role: "AI/ML Developer",
    company: "Tring AI (White Mastery Systems)",
    location: "Chennai",
    period: "Jul 2024 – Oct 2024",
    description: "Conversational Call Bot Platform",
    highlights: [
      "Built and maintained an AI-powered voice call-bot using LLMs, handling real-time conversational state with a custom turn-taking engine.",
      "Designed a goal-oriented dialogue management layer that improved task completion accuracy and made conversations feel noticeably more natural.",
      "Created a centralized LLM service layer—one reusable inference interface shared across all platform applications, cutting redundant integrations.",
      "Integrated Retrieval-Augmented Generation (RAG) to ground responses in relevant context, reducing hallucinations and improving answer quality.",
      "Streamlined tool-calling APIs, making it significantly easier for the team to wire in external services without boilerplate.",
      "Implemented response and audio caching that cut perceived latency—users noticed faster bot replies on repeat query patterns.",
      "Benchmarked five TTS providers across voice quality, latency, and cost; the findings directly drove the platform’s TTS selection.",
      "Researched and tested noise-reduction approaches to improve call clarity on low-quality network connections."
    ]
  }
];

export const education = [
  {
    institution: "ER&DCI Institute of Technology",
    degree: "M.Tech. in Cyber Forensics and Information Security",
    location: "Thiruvananthapuram",
    period: "2024 – 2026 (Ongoing)",
    details: [
      "Semester 1 grades: Cyber Forensics & Incident Response (A+), File System Forensic Analysis (A), Advanced Machine Learning (B+), Computer Security Lab (A+), Research Methodology & IPR (S).",
      "Semester 2: Advanced Data Structures & Algorithms, Network Security, and forensics electives.",
      "Mini Project (Sem 2): Unified Cyber Threat Intelligence System."
    ]
  },
  {
    institution: "College of Engineering Adoor",
    degree: "B.Tech. in Computer Science Engineering",
    location: "Pathanamthitta",
    period: "2020 – 2024",
    details: [
      "CGPA: 7.71",
      "Core coursework: data structures, algorithms, OOP, computer architecture, OS, databases, networking, compiler design, AI, and deep learning.",
      "Active member of TRACE and IEEE; participated in technical events and knowledge-sharing initiatives."
    ]
  }
];

export const certifications = [
  {
    name: "Programming in Modern C++",
    issuer: "NPTEL Swayam",
    url: "" // Can be a URL or local PDF path like '/certs/cpp.pdf'
  },
  {
    name: "Database Management Systems",
    issuer: "NPTEL Swayam",
    url: ""
  }
];

export const skills = [
  { category: "Languages", items: ["Python", "C", "C++", "Java", "C#", "SQL"] },
  { category: "AI / ML", items: ["LLMs", "RAG", "NLP", "Deep Learning", "Audio Processing", "Noise Reduction"] },
  { category: "Systems", items: ["Linux", "OS internals", "RTOS concepts"] },
  { category: "Tools", items: ["Git", "Docker", "CMake", "Meson", "UV", "SSH"] },
  { category: "Concepts", items: ["OOP", "Data Structures & Algorithms", "Compiler Design", "Networking", "Cryptography"] }
];
