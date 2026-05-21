import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobById } from "@/lib/jobs";

export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <main className="flex-1 bg-slate-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-6">
          <Link href="/jobs" className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1">
            ← Back to Jobs
          </Link>
        </div>

        {/* Job Header */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="flex gap-6 items-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 border border-blue-300 flex items-center justify-center text-blue-800 font-bold text-3xl shadow-inner">
                {job.company.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">{job.title}</h1>
                <p className="text-xl text-slate-600 font-medium">{job.company}</p>
              </div>
            </div>
            
            <div className="w-full md:w-auto flex flex-col gap-3">
              <button className="w-full md:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5">
                Apply Now
              </button>
              <button className="w-full md:w-auto px-10 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-full font-bold text-lg transition-all hover:bg-slate-50">
                Save Job
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap gap-4 border-t border-slate-100 pt-8">
            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
              <span className="text-xl">📍</span>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Location</p>
                <p className="font-bold text-slate-900">{job.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
              <span className="text-xl">💼</span>
              <div>
                <p className="text-xs text-blue-600/80 font-medium uppercase tracking-wide">Workplace</p>
                <p className="font-bold text-blue-900">{job.workplaceType}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-xl border border-green-100">
              <span className="text-xl">🎓</span>
              <div>
                <p className="text-xs text-green-600/80 font-medium uppercase tracking-wide">Type</p>
                <p className="font-bold text-green-900">{job.jobType}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-xl border border-purple-100">
              <span className="text-xl">💰</span>
              <div>
                <p className="text-xs text-purple-600/80 font-medium uppercase tracking-wide">Salary</p>
                <p className="font-bold text-purple-900">{job.salary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Job Details */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Role</h2>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
              <p>
                As a {job.title} at {job.company}, you will be joining a world-class engineering team to build scalable and robust applications. We are looking for passionate individuals who are eager to learn, solve complex problems, and make a tangible impact on our product.
              </p>
              <p>
                You will collaborate closely with product managers, designers, and other engineers to deliver high-quality software. Our tech stack includes cutting-edge tools, and we encourage our team members to explore new technologies to improve our systems.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">What You'll Do</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 leading-relaxed marker:text-blue-500">
              <li>Design, develop, test, deploy, maintain and improve software.</li>
              <li>Manage individual project priorities, deadlines and deliverables.</li>
              <li>Collaborate with cross-functional teams to define, design, and ship new features.</li>
              <li>Continuously discover, evaluate, and implement new technologies to maximize development efficiency.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Requirements</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 leading-relaxed marker:text-blue-500">
              <li>Currently pursuing a degree in Computer Science, Software Engineering, or related field.</li>
              <li>Experience with one or more general purpose programming languages including but not limited to: Java, C/C++, C#, Objective C, Python, JavaScript, or Go.</li>
              <li>Strong understanding of data structures, algorithms, and software design.</li>
              <li>Excellent communication skills and the ability to work well in a team environment.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.tags.map(tag => (
                <span key={tag} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-bold border border-slate-200 shadow-sm hover:border-slate-300 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
