import { NextResponse } from "next/server";
import { portfolio } from "@/data/portfolio";

function generateResponse(message: string): string {
  const question = message.toLowerCase().trim();

  const matches = (...words: string[]) =>
    words.some((word) => question.includes(word));

  /* Specific Project Questions */

  const matchedProject = portfolio.projects.find((project) =>
    question.includes(project.title.toLowerCase())
  );

  const medicalProject = matches(
    "medical",
    "healthmate",
    "health mate",
    "medical chatbot"
  )
    ? portfolio.projects.find((project) =>
        /medical|healthmate/i.test(project.title)
      )
    : undefined;

 const courseProject = matches(
  "course generator",
  "course generation",
  "course builder",
  "ai course builder",
  "ai course generator",
  "course creator",
  "course creation",
  "course",
  "learning platform",
  "educational project",
  "generate course",
  "build course",
  "create course"
)
  ? portfolio.projects.find((project) =>
      /course/i.test(project.title)
    )
  : undefined;

  const recommendationProject = matches(
    "recommendation",
    "product recommendation"
  )
    ? portfolio.projects.find((project) =>
        /recommendation/i.test(project.title)
      )
    : undefined;

  const project =
    matchedProject ||
    medicalProject ||
    courseProject ||
    recommendationProject;

  if (project) {
    return `${project.title}

${project.description}

Key Features:
${project.features.map((feature) => `• ${feature}`).join("\n")}

Technology Stack:
${project.technologies.join(", ")}

${project.github ? `GitHub: ${project.github}` : ""}`;
  }

  /* Resume */

  if (matches("resume", "cv", "download")) {
    return `Astin has multiple role-specific resumes available:

${portfolio.resumes
  .map(
    (resume, index) =>
      `${index + 1}. ${resume.title}\n${resume.description}`
  )
  .join("\n\n")}

Visit the Resume Center to preview or download the most relevant resume.`;
  }

  /* Contact Information */

  if (
    matches(
      "contact",
      "email",
      "linkedin",
      "github",
      "reach",
      "connect"
    )
  ) {
    return `You can connect with Astin through:

Email: ${portfolio.email}

GitHub: ${portfolio.github}

LinkedIn: ${portfolio.linkedin}

Location: ${portfolio.location}

Feel free to reach out regarding job opportunities, collaborations or technical projects.`;
  }

  /* Experience */

  if (
    matches(
      "experience",
      "internship",
      "intern",
      "rdl",
      "work history"
    )
  ) {
    return `Astin's professional experience:

${portfolio.experience
  .map(
    (item) => `${item.role}
Company: ${item.company}
Duration: ${item.duration}
Location: ${item.location}

Responsibilities:
${item.responsibilities
  .map((task) => `• ${task}`)
  .join("\n")}

Technologies:
${item.technologies.join(", ")}`
  )
  .join("\n\n")}`;
  }

  /* Education */

  if (
    matches(
      "education",
      "qualification",
      "degree",
      "college",
      "university",
      "mca",
      "bca",
      "academic"
    )
  ) {
    return `Astin's academic qualifications:

${portfolio.education
  .map(
    (item) => `${item.degree}
Institution: ${item.institution}
Duration: ${item.duration}
Percentage: ${item.percentage}
Location: ${item.location}`
  )
  .join("\n\n")}`;
  }

  /* Certifications */

  if (
    matches(
      "certificate",
      "certification",
      "certified",
      "credential"
    )
  ) {
    return `Astin's professional certifications:

${portfolio.certifications
  .map(
    (item, index) =>
      `${index + 1}. ${item.title}
Organization: ${item.organization}
Completed: ${item.date}`
  )
  .join("\n\n")}`;
  }

  /* Projects */

  if (
    matches(
      "project",
      "application",
      "portfolio project",
      "built"
    )
  ) {
    return `Here are Astin's featured projects:

${portfolio.projects
  .map(
    (item, index) =>
      `${index + 1}. ${item.title}

${item.description}

Technologies: ${item.technologies.join(", ")}`
  )
  .join("\n\n")}

Ask me about any specific project to learn more.`;
  }

  /* Technical Skills */

  if (
    matches(
      "skill",
      "technology",
      "technologies",
      "tech stack",
      "programming",
      "framework",
      "python",
      "javascript",
      "machine learning",
      "generative ai",
      "full stack",
      "data analytics"
    )
  ) {
    return `Astin's technical skills include:

${portfolio.skills
  .map(
    (skill) =>
      `${skill.category}:
${skill.technologies.join(", ")}`
  )
  .join("\n\n")}`;
  }

  /* Availability */

  if (
    matches(
      "hire",
      "hiring",
      "available",
      "availability",
      "job",
      "opportunity",
      "fresher",
      "recruit"
    )
  ) {
    return `Astin is currently ${portfolio.availability}.

He is interested in opportunities related to:

${portfolio.roles
  .map((role) => `• ${role}`)
  .join("\n")}

You can contact him at ${portfolio.email} or explore the Resume Center for role-specific resumes.`;
  }

  /* Introduction */

  if (
    matches(
      "about",
      "who is",
      "introduce",
      "background",
      "yourself",
      "astin"
    )
  ) {
    return `${portfolio.name}

${portfolio.title}

${portfolio.about}

Location: ${portfolio.location}

Availability: ${portfolio.availability}

Areas of Interest:
${portfolio.interests.join(", ")}`;
  }

  /* Greetings */

  if (
    /^(hi|hello|hey|good morning|good evening)[!. ]*$/.test(
      question
    )
  ) {
    return `Hello! 👋

I'm Astin AI, your interactive portfolio assistant.

I can help you learn about Astin's technical skills, projects, education, internship experience, certifications and career interests.

What would you like to know?`;
  }

  /* Thank You */

  if (matches("thank you", "thanks")) {
    return `You're welcome! 😊

Feel free to ask me anything else about Astin's professional profile.`;
  }

  /* Default Response */

  return `I'm Astin's portfolio assistant, so I specialize in answering questions about his professional profile.

You can ask me about:

• Technical skills
• AI and software projects
• Internship experience
• Academic qualifications
• Certifications
• Resume downloads
• Job availability
• Contact information

Try asking: "Tell me about his AI projects."`;
}

export async function GET() {
  return NextResponse.json({
    status: "success",
    message: "Astin AI Portfolio Assistant is running.",
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message = body.message;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return NextResponse.json(
        {
          error: "Please enter a valid message.",
        },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        {
          error: "Please keep your message below 1000 characters.",
        },
        { status: 400 }
      );
    }

    const response = generateResponse(message);

    return NextResponse.json({
      message: response,
      status: "success",
    });
  } catch (error) {
    console.error("Portfolio chatbot error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}