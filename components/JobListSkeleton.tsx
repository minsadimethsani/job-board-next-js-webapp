import JobCardSkeleton from "./JobCardSkeleton";

export default function JobListSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-24 mb-12 relative z-10 animate-pulse">
      <div className="flex justify-between items-end mb-8 px-4 sm:px-6 lg:px-8">
        <div>
          <div className="h-10 bg-slate-200 rounded-lg w-64 mb-3"></div>
          <div className="h-6 bg-slate-200 rounded-md w-80 sm:w-96"></div>
        </div>
      </div>

      <div className="mx-4 sm:mx-6 lg:mx-8 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {[...Array(5)].map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
