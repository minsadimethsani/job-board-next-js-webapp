export default function JobDetailsLoading() {
  return (
    <main className="flex-1 bg-slate-50 py-12 animate-pulse">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-6">
          <div className="h-5 bg-slate-200 rounded w-24"></div>
        </div>

        {/* Job Header Skeleton */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm mb-8 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="flex gap-6 items-center w-full">
              <div className="w-20 h-20 rounded-3xl bg-slate-200 flex-shrink-0"></div>
              <div className="w-full">
                <div className="h-10 bg-slate-200 rounded-md w-3/4 sm:w-96 mb-3"></div>
                <div className="h-6 bg-slate-200 rounded-md w-32"></div>
              </div>
            </div>
            
            <div className="w-full md:w-auto flex flex-col gap-3 flex-shrink-0">
              <div className="h-14 bg-slate-200 rounded-full w-full md:w-40"></div>
              <div className="h-14 bg-slate-200 rounded-full w-full md:w-40"></div>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap gap-4 border-t border-slate-100 pt-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-4 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100 w-full sm:w-40">
                <div className="w-8 h-8 rounded bg-slate-200 flex-shrink-0"></div>
                <div className="w-full">
                  <div className="h-3 bg-slate-200 rounded mb-2 w-1/2"></div>
                  <div className="h-4 bg-slate-300 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Job Details Skeleton */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-10">
          <section>
            <div className="h-8 bg-slate-200 rounded w-48 mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
              <div className="h-4 bg-slate-200 rounded w-4/5 pt-4"></div>
              <div className="h-4 bg-slate-200 rounded w-full"></div>
            </div>
          </section>

          <section>
            <div className="h-8 bg-slate-200 rounded w-40 mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-11/12"></div>
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            </div>
          </section>
          
          <section>
            <div className="h-8 bg-slate-200 rounded w-32 mb-6"></div>
            <div className="flex flex-wrap gap-2">
              <div className="h-10 bg-slate-200 rounded-lg w-20"></div>
              <div className="h-10 bg-slate-200 rounded-lg w-24"></div>
              <div className="h-10 bg-slate-200 rounded-lg w-16"></div>
              <div className="h-10 bg-slate-200 rounded-lg w-32"></div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
