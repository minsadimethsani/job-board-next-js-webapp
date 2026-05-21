import Link from "next/link";
import { Job } from "@/data/jobs";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="p-6 sm:p-8 hover:bg-slate-50 transition-colors group flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
      <div className="flex gap-6 items-start sm:items-center w-full sm:w-auto">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-xl flex-shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-300">
          {job.company.charAt(0)}
        </div>
        <div>
          <Link href={`/jobs/${job.id}`}>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1.5">{job.title}</h3>
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 mb-4">
            <span className="font-bold text-slate-800">{job.company}</span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1 font-medium bg-slate-100 px-2 py-0.5 rounded-md">📍 {job.location}</span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1 font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">💼 {job.workplaceType}</span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1 font-medium bg-green-50 text-green-700 px-2 py-0.5 rounded-md">🎓 {job.jobType}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {job.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-white text-slate-600 rounded-full text-xs font-semibold border border-slate-200 shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full sm:w-auto flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4 mt-4 sm:mt-0">
        <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{job.postedAt}</span>
        <Link href={`/jobs/${job.id}`} className="px-8 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-full font-bold text-sm hover:border-blue-600 hover:text-blue-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 inline-block text-center">
          View Job
        </Link>
      </div>
    </div>
  );
}
