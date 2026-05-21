"use client";

import { useState } from "react";

interface ApplyButtonProps {
  jobId: string;
  jobTitle: string;
  company: string;
}

export default function ApplyButton({ jobId, jobTitle, company }: ApplyButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolioUrl: "",
    coverLetter: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    // Client-side quick validation
    if (formData.coverLetter.trim().length < 50) {
      setStatus("error");
      setErrorMessage("Cover letter must be at least 50 characters.");
      return;
    }

    try {
      const res = await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to submit application.");
    }
  };

  // Close modal if user clicks outside
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && status !== "submitting") {
      setIsOpen(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full md:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
      >
        Apply Now
      </button>

      {isOpen && (
        <div 
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
        >
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl relative my-8 flex flex-col max-h-full">
            {/* Close Button */}
            {status !== "submitting" && (
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center transition-colors z-10 font-bold"
              >
                ✕
              </button>
            )}

            {status === "success" ? (
              <div className="p-12 text-center my-auto">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mx-auto mb-6 shadow-inner">
                  ✓
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Application Sent!</h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-md mx-auto">
                  Your application for the <span className="font-bold text-slate-800">{jobTitle}</span> role at <span className="font-bold text-slate-800">{company}</span> has been successfully submitted. The hiring team will be in touch soon.
                </p>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-lg transition-colors shadow-lg"
                >
                  Return to Job
                </button>
              </div>
            ) : (
              <div className="p-8 sm:p-12 overflow-y-auto">
                <div className="mb-8">
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Apply for this role</h2>
                  <p className="text-slate-600 font-medium text-lg">Submit your details for the {jobTitle} position at {company}.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        disabled={status === "submitting"}
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-black font-medium disabled:opacity-60"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        disabled={status === "submitting"}
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-black font-medium disabled:opacity-60"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Portfolio / LinkedIn URL</label>
                    <input 
                      type="url" 
                      disabled={status === "submitting"}
                      value={formData.portfolioUrl}
                      onChange={(e) => setFormData({...formData, portfolioUrl: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-black font-medium disabled:opacity-60"
                      placeholder="https://..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 flex justify-between">
                      <span>Cover Letter *</span>
                      <span className="text-slate-400 font-normal text-xs">{formData.coverLetter.length} chars</span>
                    </label>
                    <textarea 
                      required
                      disabled={status === "submitting"}
                      rows={6}
                      value={formData.coverLetter}
                      onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-black font-medium resize-none disabled:opacity-60"
                      placeholder="Why are you a great fit for this role? (Min 50 characters)"
                    ></textarea>
                  </div>

                  {status === "error" && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 font-bold text-sm flex items-center gap-3">
                      <span className="text-xl">⚠️</span> {errorMessage}
                    </div>
                  )}

                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <button 
                      type="submit" 
                      disabled={status === "submitting"}
                      className="flex-1 px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-3"
                    >
                      {status === "submitting" ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Submitting...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </button>
                    <button 
                      type="button"
                      disabled={status === "submitting"}
                      onClick={() => setIsOpen(false)}
                      className="px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-bold text-lg transition-colors disabled:opacity-60"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
