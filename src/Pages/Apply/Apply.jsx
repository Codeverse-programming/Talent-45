
import { useState } from "react";
import { Link } from "react-router-dom";
import {
//   ArrowLeft,
  UploadCloud,
  FileText,
  CheckCircle2,
  BriefcaseBusiness,
  UserRound,
//   Mail,
//   MapPin,
//   Phone,
//   Linkedin,
  Globe,
//   X,
} from "lucide-react";
import Navbars from "../../components/Navbar/Navbars";
import useScrollRestoration from "../../hooks/ScrollRestoration";

function ApplicationForm() {
  useScrollRestoration("talent45_jobs_scroll");
  const [cv, setCv] = useState(null);
  const [supportingFiles, setSupportingFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    education: "",
    experience: "",
    coverLetter: "",
    linkedin: "",
    portfolio: "",
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cv) {
      alert("Please upload your CV/Resume.");
      return;
    }

    // Connect this form to your backend/API before using in production.
    console.log("Application submitted:", {
      ...formData,
      cv,
      supportingFiles,
    });

    setSubmitted(true);
  };

  const inputStyle =
    "w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 transition text-slate-800 placeholder:text-slate-400 placeholder:font-regular-font";

  const labelStyle =
    "block text-sm font-semibold text-slate-700 mb-2 font-sub-heading-font";

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white rounded-3xl p-8 md:p-12 text-center shadow-sm border border-slate-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={42} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-3 font-sub-heading-font">
            Application Submitted!
          </h1>

          <p className="text-slate-600 leading-7 mb-8 font-regular-font">
            Thank you for applying through Talent45. Your application
            has been submitted. An acknowledgement email will be sent
            once the application is successfully received by our server.
          </p>

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center bg-blue-900 hover:bg-blue-800 text-white px-8 py-3.5 rounded-xl font-semibold transition font-regular-font"
          >
            Browse More Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f9fc]">

      <Navbars />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:pt-30">

        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-block bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 font-regular-font">
            Job Application
          </span>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 mb-4 font-sub-heading-font">
            Take the Next Step in Your Career
          </h1>

          <p className="text-slate-500 leading-7 font-regular-font">
            Complete the application form below and submit your details
            to be considered for this opportunity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">

          {/* Main Form */}
          <div className="space-y-7">

            {/* Personal Information */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                  <UserRound size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-sub-heading-font">
                    Personal Information
                  </h2>
                  <p className="text-sm text-slate-500 font-regular-font">
                    Tell us a little about yourself.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="md:col-span-2">
                  <label className={labelStyle}>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+234 800 000 0000"
                    className={inputStyle}
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Current Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State, Country"
                    className={inputStyle}
                    required
                  />
                </div>

              </div>
            </section>

            {/* Education & Experience */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                  <BriefcaseBusiness size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-sub-heading-font">
                    Education & Experience
                  </h2>
                  <p className="text-sm text-slate-500 font-regular-font">
                    Share your academic and professional background.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelStyle}>
                    Educational Qualifications *
                  </label>
                  <textarea
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Institution, qualification, course of study and graduation year..."
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Work Experience *</label>
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Describe your previous roles, employers, responsibilities and years of experience. If you have no formal work experience, tell us about relevant projects or internships."
                    className={inputStyle}
                    required
                  />
                </div>
              </div>
            </section>

            {/* Documents */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center">
                  <FileText size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 font-sub-heading-font">
                    Application Documents
                  </h2>
                  <p className="text-sm text-slate-500 font-regular-font">
                    Upload your CV and other supporting documents.
                  </p>
                </div>
              </div>

              {/* CV Upload */}
              <div className="mb-7">
                <label className={labelStyle}>CV / Resume *</label>

                <label className="block border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-2xl p-8 text-center cursor-pointer hover:bg-blue-50 transition">
                  <UploadCloud size={35} className="mx-auto text-blue-800 mb-3" />
                  <p className="font-bold text-slate-800 font-sub-heading-font">
                    Click to upload your CV
                  </p>
                  <p className="text-sm text-slate-500 mt-2 font-regular-font">
                    PDF, DOC or DOCX (Maximum 5MB)
                  </p>

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setCv(e.target.files[0] || null)}
                    className="hidden"
                    required
                  />
                </label>

                {cv && (
                  <div className="flex items-center justify-between mt-3 bg-slate-50 rounded-lg p-3">
                    <span className="text-sm text-slate-700 truncate">
                      {cv.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCv(null)}
                      className="text-red-500 ml-3"
                    >
                      <span className="text-lg font-bold">×</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Cover Letter */}
              <div className="mb-7">
                <label className={labelStyle}>Cover Letter *</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell the employer why you are interested in this role and why you would be a good fit..."
                  className={inputStyle}
                  required
                />
              </div>

              {/* Supporting Documents */}
              <div>
                <label className={labelStyle}>
                  Portfolio / Supporting Documents
                  <span className="font-normal text-slate-400"> (Optional)</span>
                </label>

                <label className="flex items-center gap-4 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-blue-400 transition">
                  <div className="w-11 h-11 bg-slate-100 rounded-lg flex items-center justify-center text-blue-900">
                    <UploadCloud size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm font-sub-heading-font">
                      Upload supporting files
                    </p>
                    <p className="text-xs text-slate-500 mt-1 font-regular-font">
                      PDF, DOC, DOCX, JPG or PNG
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={(e) => setSupportingFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                </label>

                {supportingFiles.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {supportingFiles.map((file, index) => (
                      <li key={`${file.name}-${index}`} className="text-sm text-slate-600">
                        {file.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* Online Profiles */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-2 font-sub-heading-font">
                Professional Profiles
              </h2>
              <p className="text-sm text-slate-500 mb-6 font-regular-font">
                Help employers learn more about your professional work.
              </p>

              <div className="space-y-5">
                <div>
                  <label className={labelStyle}>
                    LinkedIn Profile
                    <span className="font-normal text-slate-400"> (Optional)</span>
                  </label>
                  <div className="relative">
                    <span className="font-bold text-lg absolute left-4 top-1/2 -translate-y-1/2 block text-[#0A66C2]">in</span>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className={`${inputStyle} pl-12`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>
                    Portfolio / Website
                    <span className="font-normal text-slate-400"> (Optional)</span>
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-800 font-semibold" size={19} />
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://yourportfolio.com"
                      className={`${inputStyle} pl-12`}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Consent */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                  className="mt-1 w-5 h-5 accent-blue-900"
                />
                <span className="text-sm text-slate-600 leading-7 font-regular-font">
                  I consent to Talent45 processing my personal information
                  and application documents for recruitment purposes. I
                  confirm that the information provided is accurate and
                  agree to the applicable{" "}
                  <Link to="/privacy-policy" className="text-blue-800 font-semibold underline">
                    Privacy Policy
                  </Link>.
                </span>
              </label>
            </section>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#feb908] hover:bg-[#e9a900] text-slate-950 font-bold text-lg py-5 rounded-xl shadow-sm transition font-regular-font"
            >
              Submit Application
            </button>

            <p className="text-center text-sm text-slate-500 font-sub-heading-font">
              By submitting, you confirm that all information provided is accurate.
            </p>

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            <div className="bg-[#0b1f47] text-white rounded-2xl p-7">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-5">
                <BriefcaseBusiness size={24} className="text-yellow-400" />
              </div>

              <h3 className="text-xl font-bold mb-3 font-sub-heading-font">
                Your Next Opportunity Starts Here
              </h3>

              <p className="text-blue-100 text-sm leading-7 font-regular-font">
                Make your application count. Provide accurate details
                and showcase your skills, qualifications and experience.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h3 className="font-bold text-slate-900 mb-5 font-sub-heading-font">
                Application Checklist
              </h3>

              <div className="space-y-4 text-sm text-slate-600 font-regular-font">
                {[
                  "Personal information",
                  "Educational qualifications",
                  "Work experience",
                  "Updated CV / Resume",
                  "Cover letter",
                  "Consent confirmation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-green-600 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="font-bold text-blue-950 mb-2 font-sub-heading-font">
                What happens next?
              </h3>
              <p className="text-sm text-blue-900 leading-7 font-regular-font">
                After your application is successfully submitted, you
                should receive an acknowledgement email. The employer
                can then review your application.
              </p>
            </div>

          </aside>
        </form>
      </main>
    </div>
  );
}

export default ApplicationForm;
