"use client";

import { useState } from "react";
import Link from "next/link";

export default function PostJobPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would be an API call to a backend database.
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <main className="flex-1 flex flex-col bg-slate-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-100 flex flex-col items-center">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mb-6">
              ✓
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Job Posted Successfully!</h1>
            <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
              Your job listing has been published. Thousands of students will now be able to see and apply for this position.
            </p>
            <div className="flex gap-4">
              <button onClick={() => setIsSubmitted(false)} className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 transition-colors">
                Post Another Job
              </button>
              <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col bg-slate-50 py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Post a Job</h1>
          <p className="text-lg text-slate-600 font-medium">Reach thousands of ambitious software engineering students looking for their next opportunity.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Basic Information */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">1</span>
                Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="jobTitle" className="block text-sm font-bold text-slate-700 mb-2">Job Title *</label>
                  <input type="text" id="jobTitle" required placeholder="e.g. Software Engineering Intern" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="companyName" className="block text-sm font-bold text-slate-700 mb-2">Company Name *</label>
                  <input type="text" id="companyName" required placeholder="e.g. Acme Corp" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="jobType" className="block text-sm font-bold text-slate-700 mb-2">Job Type *</label>
                  <select id="jobType" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Select a type...</option>
                    <option value="internship">Internship</option>
                    <option value="co-op">Co-op</option>
                    <option value="new-grad">New Grad / Entry Level</option>
                    <option value="part-time">Part-time</option>
                  </select>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Location & Compensation */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">2</span>
                Location & Compensation
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="locationType" className="block text-sm font-bold text-slate-700 mb-2">Workplace Type *</label>
                  <select id="locationType" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Select a workplace...</option>
                    <option value="remote">Remote</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="on-site">On-site</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-bold text-slate-700 mb-2">Location (City, Country)</label>
                  <input type="text" id="location" placeholder="e.g. San Francisco, CA" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="salary" className="block text-sm font-bold text-slate-700 mb-2">Salary / Compensation (Optional)</label>
                  <input type="text" id="salary" placeholder="e.g. $40/hr or $80,000/yr" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Job Details */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">3</span>
                Job Details
              </h2>
              <div className="space-y-6">
                <div>
                  <label htmlFor="description" className="block text-sm font-bold text-slate-700 mb-2">Job Description *</label>
                  <textarea id="description" required rows={5} placeholder="Describe the responsibilities and day-to-day tasks..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"></textarea>
                </div>
                <div>
                  <label htmlFor="requirements" className="block text-sm font-bold text-slate-700 mb-2">Requirements / Qualifications *</label>
                  <textarea id="requirements" required rows={4} placeholder="List the skills, tools, and experience required..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"></textarea>
                </div>
                <div>
                  <label htmlFor="applyLink" className="block text-sm font-bold text-slate-700 mb-2">Application Link or Email *</label>
                  <input type="text" id="applyLink" required placeholder="https://yourcompany.com/careers/apply or jobs@company.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                  <p className="text-xs text-slate-500 mt-2">Where should candidates go to apply for this job?</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50">
                Post Job
              </button>
              <p className="text-center text-xs text-slate-500 mt-4 font-medium">
                By posting a job, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
