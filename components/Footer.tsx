import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:-rotate-12 transition-transform">
                JB
              </div>
              <span className="text-2xl font-bold text-slate-900">
                Job Board
              </span>
            </Link>
            <p className="text-slate-500 mb-6 max-w-sm leading-relaxed">
              The premier destination for software engineering students to find internships, co-ops, and entry-level positions.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-4 tracking-tight">Platform</h3>
            <ul className="space-y-3">
              <li><Link href="/jobs" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Browse Jobs</Link></li>
              <li><Link href="/companies" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Companies</Link></li>
              <li><Link href="/pricing" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-4 tracking-tight">Employers</h3>
            <ul className="space-y-3">
              <li><Link href="/post-job" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Post a Job</Link></li>
              <li><Link href="/pricing" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-4 tracking-tight">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} Job Board for Students. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Placeholder social icons */}
            <div className="w-8 h-8 rounded-full bg-slate-200 hover:bg-blue-100 hover:text-blue-600 flex items-center justify-center text-slate-400 transition-colors cursor-pointer">
              X
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 hover:bg-blue-100 hover:text-blue-600 flex items-center justify-center text-slate-400 transition-colors cursor-pointer">
              in
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-200 hover:bg-blue-100 hover:text-blue-600 flex items-center justify-center text-slate-400 transition-colors cursor-pointer">
              gh
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
