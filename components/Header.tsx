import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md shadow-sm border-blue-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform">
                JB
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent leading-none">
                  Job Board
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">For Students</span>
              </div>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-sm text-slate-600 hover:text-blue-600 font-semibold transition-colors">Home</Link>
            <Link href="/jobs" className="text-sm text-slate-600 hover:text-blue-600 font-semibold transition-colors">Find Jobs</Link>
            <Link href="/companies" className="text-sm text-slate-600 hover:text-blue-600 font-semibold transition-colors">Companies</Link>
          </nav>
          <div className="flex items-center space-x-3 sm:space-x-4">
            <Link href="/post-job" className="text-sm text-slate-600 hover:text-blue-600 font-semibold transition-colors hidden md:block mr-2">
              Post a Job
            </Link>
            <div className="hidden md:block w-px h-4 bg-slate-200"></div>
            <Link href="/login" className="text-sm text-slate-600 hover:text-blue-600 font-semibold transition-colors hidden sm:block">
              Login
            </Link>
            <Link href="/signup" className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-full font-semibold transition-all shadow-sm shadow-blue-200 hover:shadow-md hover:shadow-blue-300">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
