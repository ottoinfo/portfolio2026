const constants = {
  about: {
    name: "Matthew Otto",
    email: "me@ottoinfo.com",
    jobTitle: "Senior Frontend Engineer",
    primarySkills: "React, TypeScript, Next.js, Node.js",
    location: "Anaheim, CA",
    phone: "714.724.6786",
    website: "https://ottoinfo.com",
  },
  app: {
    pageNotFound: "404",
    backToSafety: "Back to Safety",
    pageErrorOfSomeKind: "An error occurred",
    errorsSupport:
      "If the problem persists, please contact support at {emailLink}",
    supportEmailLink: "support@ottoinfo.com",
    resetErrorButtonText: "Reset Error",
    networkError: "Network Error",
    missingNecessaryCookies: "Missing Necessary Cookies",
    loading: "Loading...",
    oops: "Oops!",
    nothingHere: "Nothing here...",
  },
  links: {
    linkedIn: "LinkedIn",
    linkedInLink: `https://www.linkedin.com/in/mcotto/`,
    github: "GitHub",
    githubLink: `https://github.com/ottoinfo`,
    githubPortfolio: "GitHub Portfolio",
    githubPortfolioLink: `https://github.com/ottoinfo/portfolio2026`,
    githubDocker: "GitHub Docker",
    githubDockerLink: `https://github.com/ottoinfo`,
  },
  seoMetadata: {
    title: "OTTO+INFO",
    description:
      "Matthew Otto - Fullstack developer passionate about creating and sharing things on internet",
    keywords: [`Matt Otto, Matthew Otto, Matt, Matthew, Otto, ottinfo.com`],
    social: {
      email: "hi@ottinfo.com",
      linkedinLink: `https://www.linkedin.com/in/mcotto/`,
      githubLink: `https://github.com/ottoinfo`,
    },
    repo: `https://github.com/adarshaacharya/ottinfo.com`,
  },
} as const;

export default constants;
