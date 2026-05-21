import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 bg-slate-50 flex items-center justify-center py-24">
      <div className="text-center px-4 relative z-10">
        <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 text-blue-600 rounded-3xl mb-8 shadow-inner shadow-blue-500/10 text-5xl font-extrabold transform -rotate-3 hover:rotate-0 transition-transform">
          404
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">Page Not Found</h1>
        <p className="text-lg text-slate-600 font-medium mb-10 max-w-md mx-auto leading-relaxed">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <Link
          href="/"
          className="inline-block px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
        >
          Return to Homepage
        </Link>
      </div>
    </main>
  );
}
