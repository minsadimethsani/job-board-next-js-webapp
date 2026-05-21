export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  workplaceType: "Remote" | "Hybrid" | "On-site";
  jobType: "Internship" | "Co-op" | "New Grad" | "Part-time";
  salary: string;
  postedAt: string;
  tags: string[];
}

const rawJobs: Omit<Job, "id">[] = [
  {
    title: "Software Engineering Intern",
    company: "Vercel",
    location: "San Francisco, CA",
    workplaceType: "Remote",
    jobType: "Internship",
    salary: "$45 - $55 / hr",
    postedAt: "2 days ago",
    tags: ["React", "Next.js", "TypeScript"]
  },
  {
    title: "Junior Backend Developer",
    company: "Stripe",
    location: "Seattle, WA",
    workplaceType: "Hybrid",
    jobType: "New Grad",
    salary: "$120,000 / yr",
    postedAt: "1 week ago",
    tags: ["Go", "API", "PostgreSQL"]
  },
  {
    title: "Data Science Co-op",
    company: "Shopify",
    location: "Toronto, ON",
    workplaceType: "Remote",
    jobType: "Co-op",
    salary: "$40 / hr",
    postedAt: "3 days ago",
    tags: ["Python", "SQL", "Machine Learning"]
  },
  {
    title: "Frontend Developer Intern",
    company: "Figma",
    location: "San Francisco, CA",
    workplaceType: "On-site",
    jobType: "Internship",
    salary: "$50 / hr",
    postedAt: "5 hours ago",
    tags: ["React", "WebGL", "CSS"]
  },
  {
    title: "Full Stack Engineer (New Grad)",
    company: "Discord",
    location: "Remote",
    workplaceType: "Remote",
    jobType: "New Grad",
    salary: "$130,000 / yr",
    postedAt: "2 weeks ago",
    tags: ["Elixir", "React", "WebRTC"]
  },
  {
    title: "Mobile App Developer Intern",
    company: "Airbnb",
    location: "Seattle, WA",
    workplaceType: "Hybrid",
    jobType: "Internship",
    salary: "$48 / hr",
    postedAt: "1 day ago",
    tags: ["Swift", "React Native", "iOS"]
  },
  {
    title: "Security Engineering Intern",
    company: "Cloudflare",
    location: "Austin, TX",
    workplaceType: "Hybrid",
    jobType: "Internship",
    salary: "$42 / hr",
    postedAt: "4 days ago",
    tags: ["Rust", "Security", "Networking"]
  },
  {
    title: "DevOps Engineer (Entry Level)",
    company: "GitLab",
    location: "Remote",
    workplaceType: "Remote",
    jobType: "New Grad",
    salary: "$110,000 / yr",
    postedAt: "1 week ago",
    tags: ["Docker", "Kubernetes", "CI/CD"]
  },
  {
    title: "Machine Learning Intern",
    company: "OpenAI",
    location: "San Francisco, CA",
    workplaceType: "On-site",
    jobType: "Internship",
    salary: "$60 / hr",
    postedAt: "Just now",
    tags: ["Python", "PyTorch", "LLMs"]
  },
  {
    title: "Cloud Infrastructure Co-op",
    company: "AWS",
    location: "Seattle, WA",
    workplaceType: "On-site",
    jobType: "Co-op",
    salary: "$45 / hr",
    postedAt: "2 weeks ago",
    tags: ["AWS", "Linux", "Python"]
  },
  {
    title: "Product Engineer (New Grad)",
    company: "Notion",
    location: "New York, NY",
    workplaceType: "Hybrid",
    jobType: "New Grad",
    salary: "$125,000 / yr",
    postedAt: "3 days ago",
    tags: ["React", "Node.js", "TypeScript"]
  },
  {
    title: "QA Automation Intern",
    company: "Atlassian",
    location: "Remote",
    workplaceType: "Remote",
    jobType: "Internship",
    salary: "$35 / hr",
    postedAt: "1 month ago",
    tags: ["Cypress", "Selenium", "JavaScript"]
  },
  {
    title: "Software Engineer, Early Career",
    company: "Pinterest",
    location: "San Francisco, CA",
    workplaceType: "Hybrid",
    jobType: "New Grad",
    salary: "$135,000 / yr",
    postedAt: "5 days ago",
    tags: ["Python", "Django", "React"]
  },
  {
    title: "Game Developer Intern",
    company: "Epic Games",
    location: "Cary, NC",
    workplaceType: "On-site",
    jobType: "Internship",
    salary: "$40 / hr",
    postedAt: "2 days ago",
    tags: ["C++", "Unreal Engine", "Math"]
  },
  {
    title: "Systems Engineer Co-op",
    company: "NVIDIA",
    location: "Santa Clara, CA",
    workplaceType: "On-site",
    jobType: "Co-op",
    salary: "$50 / hr",
    postedAt: "1 week ago",
    tags: ["C", "C++", "Hardware"]
  },
  // Adding a duplicate title+company deliberately to test the suffix generator
  {
    title: "Software Engineering Intern",
    company: "Vercel",
    location: "New York, NY",
    workplaceType: "Hybrid",
    jobType: "Internship",
    salary: "$45 - $55 / hr",
    postedAt: "1 day ago",
    tags: ["React", "Next.js", "Node.js"]
  }
];

/**
 * Generates a URL-friendly slug from the job title and company.
 */
function generateSlug(title: string, company: string): string {
  return `${title}-${company}`
    .toLowerCase()
    // Replace non-alphanumeric characters with hyphens
    .replace(/[^a-z0-9]+/g, "-")
    // Remove leading and trailing hyphens
    .replace(/(^-|-$)+/g, "");
}

// Track occurrences of slugs to handle duplicates
const slugCounts: Record<string, number> = {};

export const jobsData: Job[] = rawJobs.map((job) => {
  const baseSlug = generateSlug(job.title, job.company);
  let finalSlug = baseSlug;

  // If we've seen this slug before, append a number
  if (slugCounts[baseSlug]) {
    finalSlug = `${baseSlug}-${slugCounts[baseSlug]}`;
    slugCounts[baseSlug]++;
  } else {
    // First time seeing this slug
    slugCounts[baseSlug] = 1;
  }

  return {
    ...job,
    id: finalSlug,
  };
});
