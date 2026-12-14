const config = {
  title: "Sahil Chourasiya | Java Full Stack Developer",
  description: {
    long: "Portfolio of Sahil Chourasiya, a Java Full Stack Developer building full-stack web applications with Java, Spring Boot, MySQL, JavaScript, React, HTML, and CSS.",
    short:
      "Sahil Chourasiya is a Java Full Stack Developer building web applications with Java, Spring Boot, MySQL, and React.",
  },
  keywords: [
    "Sahil Chourasiya",
    "Java Full Stack Developer",
    "Java",
    "Spring Boot",
    "MySQL",
    "JavaScript",
    "React",
    "HTML",
    "CSS",
    "Git",
    "GitHub",
    "portfolio",
  ],
  author: "Sahil Chourasiya",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  // Production domain: defaults to VERCEL_PROJECT_PRODUCTION_URL / NEXT_PUBLIC_SITE_URL or localhost for dev
  site:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  // Navbar GitHub star badge — defaults to the upstream template repository
  // until NEXT_PUBLIC_GITHUB_USERNAME / NEXT_PUBLIC_GITHUB_REPO are configured.
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "gowtham16122004",
  githubRepo: process.env.NEXT_PUBLIC_GITHUB_REPO || "3d-portfolio",

  // Path or URL to actual resume PDF once supplied (e.g. "/assets/Resume/Sahil_Chourasiya_Resume.pdf").
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL || "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  },
};
export { config };
