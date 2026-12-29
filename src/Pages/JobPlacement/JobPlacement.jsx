
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  FileText,
  UserRound,
  Upload,
  CheckCircle2,
  ArrowRight,
  Target,
//   CalendarCheck,
  GraduationCap,
  ClipboardCheck,
  MessageSquare,
  ShieldCheck,
  Star,
  Clock,
//   CircleHelp,
  Video,
  Send,
} from "lucide-react";

const packages = [
  {
    name: "Career Starter",
    description: "Build a stronger foundation for your job search.",
    features: [
      "Professional CV review",
      "CV improvement recommendations",
      "Professional profile guidance",
      "Job search guidance",
    ],
    popular: false,
    label: "For job seekers",
  },
  {
    name: "Career Ready",
    description: "Prepare yourself to compete confidently for opportunities.",
    features: [
      "Professional CV revamp",
      "LinkedIn profile optimisation",
      "Interview preparation",
      "Career guidance session",
    ],
    popular: true,
    label: "Career development",
  },
  {
    name: "Job Placement",
    description: "Receive structured support throughout your placement journey.",
    features: [
      "Professional profile assessment",
      "Job placement assistance",
      "Interview preparation support",
      "Four guaranteed interview opportunities",
    ],
    popular: false,
    label: "Applicable package",
  },
];

const interviewStages = [
  {
    number: 1,
    title: "Interview Opportunity 1",
    status: "Pending",
  },
  {
    number: 2,
    title: "Interview Opportunity 2",
    status: "Pending",
  },
  {
    number: 3,
    title: "Interview Opportunity 3",
    status: "Pending",
  },
  {
    number: 4,
    title: "Interview Opportunity 4",
    status: "Pending",
  },
];

function JobPlacement() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    profession: "",
    experience: "",
    linkedin: "",
    package: "Job Placement",
  });

  const [cv, setCv] = useState(null);
  const [submitted, setSubmitted] = useState(false);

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
      alert("Please upload your CV before submitting.");
      return;
    }

    // Frontend demonstration only.
    console.log("Job Placement Registration:", formData, cv);

    setSubmitted(true);
  };

  return (
    <main className="bg-white font-regular-font">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#020932] px-5 py-20 text-white md:px-12 lg:px-20 lg:py-28">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#feb908]">
              <BriefcaseBusiness size={16} />
              TALENT45 JOB PLACEMENT
            </p>

            <h1 className="font-bold-font text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Your Career.
              <br />
              Your Next
              <span className="text-[#feb908]"> Opportunity.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75 md:text-lg">
              Take the next step in your professional journey.
              Talent45 provides job placement assistance, professional
              profile improvement and interview preparation to help
              you approach employment opportunities with confidence.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#register"
                className="flex items-center gap-3 rounded-lg bg-[#feb908] px-7 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
              >
                Register for Placement
                <ArrowRight size={18} />
              </a>

              <a
                href="#packages"
                className="rounded-lg border border-white/40 px-7 py-4 text-sm font-semibold transition hover:bg-white/10"
              >
                Explore Packages
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-blue-100/70">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#feb908]" />
                Professional Profile Support
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#feb908]" />
                Interview Preparation
              </span>
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/job-placement-hero.png"
              alt="Professional preparing for career opportunities"
              className="h-80 w-full rounded-2xl object-cover shadow-2xl md:h-107.5"
            />

            <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-white/20 bg-white p-5 text-[#020932] shadow-xl sm:left-8 sm:right-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#feb908]">
                  <Target size={25} />
                </div>
                <div>
                  <p className="font-sub-heading-font font-bold">
                    Structured Placement Support
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Move from preparation to interview opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl text-center">

          <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
            How We Support You
          </p>

          <h2 className="mt-4 font-sub-heading-font text-3xl font-bold text-[#020932] md:text-4xl">
            More Than Just a Job Search
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-gray-600 md:text-base">
            Finding the right opportunity requires more than submitting
            applications. Our job placement services combine professional
            profile development, career readiness and structured
            placement assistance.
          </p>

        </div>
      </section>

      {/* SERVICE PROCESS */}
      <section className="bg-[#f5f7fc] px-5 py-16 md:px-12 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
              Your Placement Journey
            </p>
            <h2 className="mt-3 font-sub-heading-font text-3xl font-bold text-[#020932] md:text-4xl">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: UserRound,
                title: "Register",
                text: "Create your placement profile and provide your professional information.",
              },
              {
                icon: FileText,
                title: "Submit Your CV",
                text: "Upload your CV and share your qualifications and career experience.",
              },
              {
                icon: GraduationCap,
                title: "Get Career Ready",
                text: "Access profile improvement and interview preparation services.",
              },
              {
                icon: BriefcaseBusiness,
                title: "Access Opportunities",
                text: "Receive placement support and track applicable interview opportunities.",
              },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-blue-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-[#feb908] text-[#020932]">
                    <Icon size={29} />
                  </div>

                  <p className="mt-5 text-xs font-bold uppercase tracking-widest text-blue-700">
                    Step 0{index + 1}
                  </p>

                  <h3 className="mt-3 font-sub-heading-font text-lg font-bold text-[#020932]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {step.text}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* REGISTRATION FORM */}
      <section
        id="register"
        className="scroll-mt-24 px-5 py-20 md:px-12 lg:px-20"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.8fr_1.3fr]">

          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
              Get Started
            </p>

            <h2 className="mt-4 font-sub-heading-font text-3xl font-bold leading-tight text-[#020932] md:text-4xl">
              Register for
              <span className="text-blue-700"> Job Placement.</span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Tell us about yourself and your career goals. Your
              information will help us understand your professional
              background and the opportunities you are seeking.
            </p>

            <div className="mt-8 space-y-5">

              {[
                "Share your professional background.",
                "Submit your latest CV or resume.",
                "Choose an appropriate career package.",
                "Receive guidance on your next steps.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-blue-700"
                  />
                  <p className="text-sm font-semibold text-gray-700">
                    {item}
                  </p>
                </div>
              ))}

            </div>

            <div className="mt-10 rounded-xl bg-[#020932] p-6 text-white">
              <ShieldCheck size={30} className="text-[#feb908]" />

              <h3 className="mt-4 font-sub-heading-font text-lg font-bold">
                Your Professional Journey Matters
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100/70">
                Ensure the information you provide is accurate and
                your CV reflects your current qualifications and experience.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-9">

            {submitted ? (
              <div className="flex min-h-112.5 flex-col items-center justify-center text-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <CheckCircle2 size={42} />
                </div>

                <h2 className="mt-6 font-sub-heading-font text-2xl font-bold text-[#020932]">
                  Registration Prepared!
                </h2>

                <p className="mt-4 max-w-md text-sm leading-7 text-gray-600">
                  Your registration details have been validated in this
                  demo. Connect the form to the Talent45 backend to
                  securely save your profile and CV.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCv(null);
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      location: "",
                      profession: "",
                      experience: "",
                      linkedin: "",
                      package: "Job Placement",
                    });
                  }}
                  className="mt-8 rounded-lg bg-[#020932] px-7 py-3 text-sm font-bold text-white hover:bg-blue-800"
                >
                  Register Another Applicant
                </button>

              </div>
            ) : (

              <>
                <h3 className="font-sub-heading-font text-2xl font-bold text-[#020932]">
                  Applicant Registration
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Fields marked with * are required.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#020932]">
                        Full Name *
                      </label>
                      <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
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
                        placeholder="Your email address"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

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
                        placeholder="Phone number"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#020932]">
                        Location *
                      </label>
                      <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        placeholder="City / State / Country"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Professional Field *
                    </label>
                    <input
                      name="profession"
                      value={formData.profession}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Software Developer, Accountant"
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Years of Experience
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select experience level</option>
                      <option value="No experience">No experience</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1-3 years">1–3 years</option>
                      <option value="4-6 years">4–6 years</option>
                      <option value="7-10 years">7–10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>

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
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* PACKAGE */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Interested Package *
                    </label>
                    <select
                      name="package"
                      value={formData.package}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="Career Starter">Career Starter</option>
                      <option value="Career Ready">Career Ready</option>
                      <option value="Job Placement">Job Placement</option>
                    </select>
                  </div>

                  {/* CV UPLOAD */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#020932]">
                      Upload CV / Resume *
                    </label>

                    <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-8 text-center transition hover:border-blue-600 hover:bg-blue-50">

                      <Upload size={30} className="text-blue-700" />

                      <p className="mt-3 text-sm font-semibold text-[#020932]">
                        Click to upload your CV
                      </p>

                      <p className="mt-2 text-xs text-gray-500">
                        PDF, DOC or DOCX · Maximum 5MB
                      </p>

                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                    </label>

                    {cv && (
                      <div className="mt-3 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                        <FileText size={18} />
                        <span className="break-all">{cv.name}</span>
                      </div>
                    )}
                  </div>

                  <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                    <input
                      type="checkbox"
                      required
                      className="mt-1 h-4 w-4 accent-blue-800"
                    />
                    <span>
                      I confirm that the information provided is accurate
                      and consent to Talent45 processing my information
                      for job placement and career support purposes.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#feb908] px-6 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                  >
                    Submit Registration
                    <Send size={18} />
                  </button>

                </form>
              </>
            )}

          </div>
        </div>
      </section>

      {/* CAREER READINESS PACKAGES */}
      <section
        id="packages"
        className="scroll-mt-24 bg-[#f5f7fc] px-5 py-20 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
              Invest in Your Career
            </p>

            <h2 className="mt-4 font-sub-heading-font text-3xl font-bold text-[#020932] md:text-4xl">
              Career Readiness Packages
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-600">
              Choose the level of support that matches your professional
              goals and current career needs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">

            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl ${
                  pkg.popular
                    ? "border-blue-700 ring-2 ring-blue-100"
                    : "border-gray-100"
                }`}
              >

                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#feb908] px-4 py-1.5 text-xs font-bold text-[#020932]">
                    POPULAR CHOICE
                  </span>
                )}

                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  {pkg.label}
                </p>

                <h3 className="mt-4 font-sub-heading-font text-2xl font-bold text-[#020932]">
                  {pkg.name}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-7 text-gray-600">
                  {pkg.description}
                </p>

                <div className="my-6 border-t border-gray-100" />

                <ul className="flex-1 space-y-4">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-blue-700"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?subject=${encodeURIComponent(
                    pkg.name + " Enquiry"
                  )}`}
                  className={`mt-8 flex items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-bold transition ${
                    pkg.popular
                      ? "bg-[#feb908] text-[#020932] hover:bg-[#fea008]"
                      : "bg-[#020932] text-white hover:bg-blue-800"
                  }`}
                >
                  Enquire About Package
                  <ArrowRight size={17} />
                </Link>

              </div>
            ))}

          </div>

          <p className="mt-8 text-center text-xs leading-6 text-gray-500">
            Package prices, eligibility, deliverables and terms will be
            provided by Talent45 before purchase.
          </p>

        </div>
      </section>

      {/* INTERVIEW PREPARATION */}
      <section className="px-5 py-20 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
              Prepare With Confidence
            </p>

            <h2 className="mt-4 font-sub-heading-font text-3xl font-bold leading-tight text-[#020932] md:text-4xl">
              Get Ready to Make a
              <span className="text-blue-700"> Strong Impression.</span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Interview preparation helps you communicate your
              strengths, demonstrate your experience and approach
              employment conversations with confidence.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: MessageSquare,
                  title: "Common Interview Questions",
                  text: "Learn how to approach frequently asked interview questions.",
                },
                {
                  icon: Video,
                  title: "Mock Interview Preparation",
                  text: "Practise presenting your experience and answering questions.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Professional Presentation",
                  text: "Improve your communication and interview readiness.",
                },
                {
                  icon: Target,
                  title: "Role-Specific Guidance",
                  text: "Prepare for interviews relevant to your professional field.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="font-sub-heading-font font-bold text-[#020932]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              to="/contact?subject=Interview%20Preparation"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#020932] px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Enquire About Interview Preparation
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="/images/interview-preparation.png"
              alt="Professional interview preparation session"
              className="h-87.5 w-full rounded-2xl object-cover shadow-xl md:h-120"
            />

            <div className="absolute -bottom-5 left-4 right-4 rounded-xl bg-[#feb908] p-5 text-[#020932] shadow-xl sm:left-8 sm:right-8">
              <div className="flex items-center gap-3">
                <Star size={25} />
                <p className="font-sub-heading-font font-bold">
                  Prepare. Practise. Present Your Best.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOUR INTERVIEW OPPORTUNITIES */}
      <section className="bg-[#020932] px-5 py-20 text-white md:px-12 lg:px-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#feb908]">
              Placement Progress
            </p>

            <h2 className="mt-4 font-sub-heading-font text-3xl font-bold md:text-4xl">
              Track Your Four Interview Opportunities
            </h2>

            <p className="mt-5 text-sm leading-8 text-blue-100/70 md:text-base">
              Eligible Job Placement packages include four guaranteed
              interview opportunities. Applicants can monitor each
              opportunity and follow their placement progress from
              their account dashboard.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {interviewStages.map((interview) => (
              <div
                key={interview.number}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#feb908] font-sub-heading-font text-xl font-bold text-[#020932]">
                    {interview.number}
                  </div>

                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-blue-100/70">
                    {interview.status}
                  </span>
                </div>

                <h3 className="mt-6 font-sub-heading-font font-bold">
                  {interview.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-blue-100/60">
                  Your interview opportunity details will appear here
                  when assigned.
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-blue-100/50">
                  <Clock size={15} />
                  Awaiting update
                </div>
              </div>
            ))}

          </div>

          <p className="mt-8 text-center text-xs leading-6 text-blue-100/50">
            Interview opportunities are subject to the terms, eligibility
            and conditions of the applicable package. An interview
            opportunity does not guarantee employment or a job offer.
          </p>

          <div className="mt-10 text-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-3 rounded-lg bg-[#feb908] px-7 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
            >
              Access Applicant Dashboard
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-2xl bg-blue-50 px-7 py-12 text-center md:flex-row md:px-12 md:text-left">

          <div>
            <h2 className="font-sub-heading-font text-2xl font-bold text-[#020932] md:text-3xl">
              Ready to Take the Next Step?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600">
              Start your placement journey with Talent45 and take
              a more structured approach to your career.
            </p>
          </div>

          <a
            href="#register"
            className="flex shrink-0 items-center gap-3 rounded-lg bg-[#feb908] px-7 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
          >
            Get Started
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </main>
  );
}

export default JobPlacement;
