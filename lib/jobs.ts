import { jobsData, Job } from "@/data/jobs";

export interface GetJobsParams {
  search?: string;
  location?: string;
  type?: string;
  workplace?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedJobs {
  jobs: Job[];
  total: number;
  page: number;
  totalPages: number;
}

export async function getJobs(params: GetJobsParams = {}): Promise<PaginatedJobs> {
  // Simulate network latency for realism
  await new Promise((resolve) => setTimeout(resolve, 300));

  const { search, location, type, workplace, page = 1, limit = 5 } = params;

  let filtered = jobsData;

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(
      (j) => j.title.toLowerCase().includes(s) || j.company.toLowerCase().includes(s)
    );
  }

  if (location) {
    filtered = filtered.filter((j) => j.location === location);
  }

  if (type) {
    filtered = filtered.filter((j) => j.jobType === type);
  }

  if (workplace) {
    filtered = filtered.filter((j) => j.workplaceType === workplace);
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedJobs = filtered.slice(startIndex, startIndex + limit);

  return {
    jobs: paginatedJobs,
    total,
    page,
    totalPages,
  };
}

export async function getJobById(id: string): Promise<Job | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return jobsData.find((j) => j.id === id) || null;
}

export async function getJobFilters() {
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  const locations = Array.from(new Set(jobsData.map(j => j.location)));
  const types = Array.from(new Set(jobsData.map(j => j.jobType)));
  const workplaces = Array.from(new Set(jobsData.map(j => j.workplaceType)));

  return {
    locations,
    types,
    workplaces
  };
}
