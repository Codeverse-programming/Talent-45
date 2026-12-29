
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
//   ArrowRight,
  Upload,
  FileText,
  CheckCircle2,
  Send,
//   BriefcaseBusiness,
} from "lucide-react";
import { InternshipsApi } from "../InternshipList/InternshipsApi";
import useScrollRestoration from "../../hooks/ScrollRestoration";

function InternshipApplication() {
  useScrollRestoration("talent45_jobs_scroll");
  const { id } = useParams();

  const internship = InternshipsApi.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    education: "",
    experience: "",
    linkedin: "",
    portfolio: "",
    coverLetter: "",
  });

  const [cv, setCv] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (!internship) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h2 className="text-2xl font-bold text-[#020932]">
          Internship Not Found
        </h2>
        <Link
          to="/internships"
          className="mt-6 rounded-lg bg-[#020932] px-6 py-3 text-white"
        >
          Browse Internships
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, DOC or DOCX file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Your CV must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    setCv(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cv) {
      alert("Please upload your CV.");
      return;
    }

    // Frontend demonstration only.
    console.log("Internship Application:", {
      internshipId: internship.id,
      internshipTitle: internship.title,
      company: internship.company,
      applicant: formData,
      cv,
    });

    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#f5f7fc] px-5 py-12 font-regular-font md:px-12 lg:px-20">

      <div className="mx-auto max-w-4xl">

        <Link
          to={`/internships/${internship.id}`}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-[#feb908]"
        >
          <ArrowLeft size={17} />
          Back to Internship Details
        </Link>

        {submitted ? (

          <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={42} />
            </div>

            <h1 className="mt-6 font-sub-heading-font text-2xl font-bold text-[#020932] md:text-3xl">
              Application Prepared Successfully!
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-gray-600">
              Your application for {internship.title} has passed
              the frontend form checks. Connect the application
              to the Talent45 backend to save it and allow the
              recruitment team to review it.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <Link
                to="/internships"
                className="rounded-lg bg-[#020932] px-6 py-3.5 text-sm font-bold text-white hover:bg-blue-800"
              >
                Browse More Internships
              </Link>

              <Link
                to="/dashboard"
                className="rounded-lg bg-[#feb908] px-6 py-3.5 text-sm font-bold text-[#020932] hover:bg-[#fea008]"
              >
                My Dashboard
              </Link>

            </div>

          </div>

        ) : (

          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl shadow-blue-900/5">

            {/* FORM HEADER */}
            <div className="bg-[#020932] px-6 py-9 text-white md:px-10">

              <span className="text-xs font-bold uppercase tracking-[3px] text-[#feb908]">
                Internship Application
              </span>

              <h1 className="mt-4 font-bold-font text-3xl font-bold md:text-4xl">
                Apply for This Opportunity
              </h1>

              <p className="mt-3 text-sm leading-7 text-blue-100/70">
                Complete the form below to submit your application.
              </p>

              <div className="mt-7 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">

                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${internship.logoColor} text-xl font-bold`}>
                  {internship.logoText}
                </div>

                <div>
                  <h2 className="font-sub-heading-font font-bold">
                    {internship.title}
                  </h2>
                  <p className="mt-1 text-sm text-blue-100/70">
                    {internship.company}
                  </p>
                </div>

              </div>

            </div>

            {/* APPLICATION FORM */}
            <form onSubmit={handleSubmit} className="space-y-9 p-6 md:p-10">

              {/* PERSONAL INFORMATION */}
              <div>

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Personal Information
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Provide your contact and personal details.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter your phone number"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Current Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="City, State"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                </div>

              </div>

              <div className="border-t border-gray-100" />

              {/* EDUCATION AND EXPERIENCE */}
              <div>

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Education and Experience
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Educational Qualification *
                    </label>
                    <input
                      type="text"
                      name="education"
                      value={formData.education}
                      onChange={handleChange}
                      required
                      placeholder="e.g. BSc Computer Science"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Experience Level
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-blue-700"
                    >
                      <option value="">Select experience</option>
                      <option value="No experience">No experience</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1-2 years">1–2 years</option>
                      <option value="3-5 years">3–5 years</option>
                      <option value="More than 5 years">More than 5 years</option>
                    </select>
                  </div>

                </div>

              </div>

              <div className="border-t border-gray-100" />

              {/* PROFESSIONAL PROFILE */}
              <div>

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Professional Profile
                </h2>

                <div className="mt-6 space-y-5">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      LinkedIn Profile
                    </label>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Portfolio / Personal Website
                    </label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://yourportfolio.com"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-blue-700"
                    />
                  </div>

                </div>

              </div>

              <div className="border-t border-gray-100" />

              {/* CV UPLOAD */}
              <div>

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Upload Your CV / Resume
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Upload your latest CV in PDF, DOC or DOCX format.
                </p>

                <label className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-9 text-center transition hover:border-blue-700 hover:bg-blue-50">

                  <Upload size={32} className="text-blue-700" />

                  <p className="mt-3 text-sm font-bold text-[#020932]">
                    Click to upload your CV
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Maximum file size: 5MB
                  </p>

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                </label>

                {cv && (
                  <div className="mt-4 flex items-center gap-3 rounded-lg bg-green-50 p-4 text-sm text-green-700">
                    <FileText size={20} />
                    <span className="break-all">{cv.name}</span>
                  </div>
                )}

              </div>

              <div className="border-t border-gray-100" />

              {/* COVER LETTER */}
              <div>

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Cover Letter
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Tell us why you are interested in this internship.
                </p>

                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows={6}
                  required
                  placeholder="Introduce yourself and explain why you would be a good fit for this internship..."
                  className="mt-5 w-full resize-none rounded-lg border border-gray-200 px-4 py-4 text-sm leading-7 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />

              </div>

              {/* CONSENT */}
              <label className="flex items-start gap-3 text-sm leading-7 text-gray-600">
                <input
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 accent-blue-800"
                />
                <span>
                  I confirm that the information provided is accurate
                  and consent to Talent45 processing my information
                  for this internship application.
                </span>
              </label>

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#feb908] px-6 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
              >
                Submit Application
                <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-400">
                Please review your information before submitting.
              </p>

            </form>

          </div>

        )}

      </div>

    </main>
  );
}

export default InternshipApplication;
