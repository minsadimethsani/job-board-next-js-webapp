import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import JobListSkeleton from "@/components/JobListSkeleton";

const JobList = dynamic(() => import("@/components/JobList"), {
  loading: () => <JobListSkeleton />,
});

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white pt-16 md:pt-24 pb-32">
        <div className="absolute inset-0 bg-grid-slate-100/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-900/[0.04] dark:bg-bottom"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            <div className="flex-1 text-center lg:text-left pt-8">
              <div className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold text-blue-700 bg-blue-100 mb-8 shadow-sm border border-blue-200">
                🚀 The #1 Job Board for Software Students
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
                Launch Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Tech Career</span> With Confidence
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Discover the best software engineering internships, co-ops, and entry-level positions tailored specifically for students and recent grads.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/jobs" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 flex items-center justify-center gap-2 group">
                  Find Jobs Now
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
                <Link href="/companies" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 rounded-full font-bold text-lg transition-all hover:border-slate-300">
                  Explore Companies
                </Link>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500 font-semibold">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-sm z-[${10-i}] ${['bg-blue-500', 'bg-cyan-500', 'bg-indigo-500', 'bg-sky-500'][i-1]}`}>
                      U{i}
                    </div>
                  ))}
                </div>
                <p>Join 10,000+ students hired last month</p>
              </div>
            </div>
            <div className="flex-1 w-full max-w-xl lg:max-w-none relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-cyan-100 rounded-[3rem] rotate-3 blur-2xl opacity-60 -z-10"></div>
              <Image 
                src="/hero-image.png" 
                alt="Software engineering student coding" 
                width={700} 
                height={600} 
                className="w-full h-auto object-contain drop-shadow-2xl hover:-translate-y-2 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Everything You Need to Succeed</h2>
            <p className="text-lg md:text-xl text-slate-600 font-medium">Built from the ground up to solve the unique challenges software students face when hunting for jobs.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent -translate-y-1/2 hidden md:block"></div>
            
            <FeatureCard 
              icon="🎯"
              title="Tailored Opportunities"
              description="No more filtering out senior roles. Every job here is meant for students, interns, or fresh graduates."
              delay="0"
            />
            <FeatureCard 
              icon="🏢"
              title="Top Tech Companies"
              description="From exciting YC startups to FAANG giants, discover companies actively looking to hire junior talent."
              delay="100"
            />
            <FeatureCard 
              icon="⚡"
              title="Fast-Track Applications"
              description="Apply with one click using your unified profile. Track all your applications in one simple dashboard."
              delay="200"
            />
          </div>
        </div>
      </section>

      {/* Dynamic Job List Section */}
      <section className="bg-slate-50 relative pb-12">
        <JobList />
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-700 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Ready to write your first line of production code?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Create your profile in 2 minutes and start applying to hundreds of internships and junior roles today.</p>
          <Link href="/signup" className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg transition-all hover:bg-blue-50 shadow-xl hover:shadow-2xl hover:-translate-y-1">
            Create Free Account
          </Link>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: string, title: string, description: string, delay: string }) {
  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 group relative z-10" style={{ animationDelay: `${delay}ms` }}>
      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl shadow-inner flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform -rotate-3 group-hover:rotate-0">
        <span>{icon}</span>
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-600 leading-relaxed font-medium">{description}</p>
    </div>
  );
}
