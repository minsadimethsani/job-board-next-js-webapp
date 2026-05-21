export default function JobCardSkeleton() {
  return (
    <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between animate-pulse bg-white group">
      <div className="flex gap-6 items-start sm:items-center w-full sm:w-auto">
        <div className="w-14 h-14 rounded-2xl bg-slate-200 flex-shrink-0"></div>
        <div className="w-full">
          <div className="h-6 bg-slate-200 rounded-md w-48 sm:w-64 mb-3"></div>
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="h-4 bg-slate-200 rounded-md w-20"></div>
            <div className="h-4 bg-slate-200 rounded-md w-16"></div>
            <div className="h-4 bg-slate-200 rounded-md w-24"></div>
            <div className="h-4 bg-slate-200 rounded-md w-16"></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="h-6 bg-slate-100 border border-slate-200 rounded-full w-16"></div>
            <div className="h-6 bg-slate-100 border border-slate-200 rounded-full w-20"></div>
            <div className="h-6 bg-slate-100 border border-slate-200 rounded-full w-14"></div>
          </div>
        </div>
      </div>
      <div className="w-full sm:w-auto flex flex-row sm:flex-col items-center sm:items-end justify-between gap-4 mt-4 sm:mt-0">
        <div className="h-6 bg-slate-200 rounded-full w-20"></div>
        <div className="h-12 bg-slate-200 rounded-full w-32 border-2 border-transparent"></div>
      </div>
    </div>
  );
}
