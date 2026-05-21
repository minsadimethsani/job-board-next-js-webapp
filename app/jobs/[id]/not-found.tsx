import Link from "next/link";

export default function JobNotFound() {
  return (
    <main className="flex-1 bg-slate-50 py-16 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-100/[0.04] bg-[bottom_1px_center] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-16 border border-slate-200 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl -mr-40 -mt-40 pointer-events-none opacity-60"></div>
          
          <div className="relative z-10">
            <div className="w-24 h-24 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-400 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-8 shadow-inner border border-slate-200 transform -rotate-6">
              📭
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Opportunity Closed
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 font-medium mb-10 leading-relaxed max-w-xl mx-auto">
              This job posting is no longer available. It has likely been filled by another candidate or removed by the employer.
            </p>

            <div className="p-6 sm:p-8 bg-blue-50/50 rounded-3xl border border-blue-100 mb-12 text-left max-w-xl mx-auto">
              <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2 text-lg">
                <span className="text-blue-600">💡</span> Don't miss out!
              </h3>
              <p className="text-blue-800/80 font-medium leading-relaxed">
                The tech industry moves fast. We have hundreds of other fresh software engineering internships and entry-level roles waiting for you to apply today.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/jobs" 
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
              >
                Browse Open Jobs
              </Link>
              <Link 
                href="/" 
                className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-full font-bold text-lg transition-all hover:bg-slate-50 hover:border-slate-300"
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
