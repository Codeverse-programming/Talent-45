
import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Clock,
  GraduationCap,
  FileText,
  UserRoundCheck,
  ClipboardCheck,
  CheckCircle,
  //   MessageCircle,
  Search,
  Sparkles,
  //   CalendarDays,
} from "lucide-react";

import { FiLinkedin } from "react-icons/fi";
import jobLogo from '../../assets/images/job-logo.png'
import jobLogo1 from '../../assets/images/job-logo1.png'
import jobLogo2 from '../../assets/images/job-logo2.png'
// import jobLogo3 from '../../assets/images/job-logo3.png'
import { Link } from "react-router-dom";
import internshipHero from "../../assets/images/talent-internship.png"
import internshipPlacement from "../../assets/images/talent-placement.png"
import Navbars from "../../components/Navbar/Navbars";
import Footer from "../../components/Footer/Footer";
import "./InternshipServices.css"
import useScrollRestoration from "../../hooks/ScrollRestoration";

const internships = [
  {
    id: 1,
    title: "Frontend Development Intern",
    company: "TechPlus Ltd",
    location: "Lagos",
    duration: "3 Months",
    type: "Hybrid",
    category: "Technology",
    logo: jobLogo,
    description:
      "Gain practical experience building responsive web applications and working with modern frontend technologies.",
  },
  {
    id: 2,
    title: "Digital Marketing Intern",
    company: "GrowthHub Africa",
    location: "Remote",
    duration: "6 Months",
    type: "Remote",
    category: "Marketing",
    logo: jobLogo1,
    description:
      "Learn digital marketing strategies, social media management, content creation and campaign analysis.",
  },
  {
    id: 3,
    title: "Cloud Engineering Intern",
    company: "Innovate Africa",
    location: "Abuja",
    duration: "4 Months",
    type: "On-site",
    category: "Cloud Computing",
    logo: jobLogo2,
    description:
      "Develop practical cloud computing skills through guided projects and infrastructure management.",
  },
];

const services = [
  {
    icon: FileText,
    title: "CV & Resume Revamp",
    description:
      "Improve your CV with professional formatting, stronger descriptions and relevant keywords.",
    features: ["CV review", "Professional formatting", "ATS optimisation"],
  },
  {
    icon: FiLinkedin,
    title: "LinkedIn Profile Optimisation",
    description:
      "Build a professional LinkedIn presence that clearly communicates your skills and experience.",
    features: ["Profile review", "Headline improvement", "Professional summary"],
  },
  {
    icon: UserRoundCheck,
    title: "Interview Preparation",
    description:
      "Build confidence and prepare for recruitment interviews with practical guidance.",
    features: ["Interview coaching", "Practice questions", "Feedback"],
  },
  {
    icon: Sparkles,
    title: "Career Readiness Package",
    description:
      "Prepare for the workplace with practical career development and job readiness support.",
    features: ["Career guidance", "Workplace readiness", "Skills assessment"],
  },
];

function InternshipServices() {
  useScrollRestoration("talent45_jobs_scroll");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showPlacementForm, setShowPlacementForm] = useState(false);

  const filteredInternships = internships.filter((internship) => {
    const matchesSearch =
      internship.title.toLowerCase().includes(search.toLowerCase()) ||
      internship.company.toLowerCase().includes(search.toLowerCase()) ||
      internship.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || internship.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Navbars />
      <div className="bg-white font-regular-font">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#020932] px-5 py-34 text-white md:px-12 lg:px-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-9xl items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2 text-sm text-[#feb908]">
                <GraduationCap size={17} />
                Build Experience. Grow Your Career.
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Take the First Step Towards Your
                <span className="text-[#feb908]"> Career.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-300">
                Explore internship opportunities, gain practical work
                experience and access professional career services
                designed to prepare you for the workplace.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById("internship-opportunities")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="flex items-center gap-3 rounded-lg bg-[#feb908] px-7 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                >
                  Browse Internships
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => setShowPlacementForm(true)}
                  className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#020932]"
                >
                  Get Placement Support
                </button>
              </div>

              <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-7">
                <div>
                  <h3 className="text-2xl font-bold text-[#feb908]">01</h3>
                  <p className="mt-1 text-sm text-gray-400">Explore opportunities</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#feb908]">02</h3>
                  <p className="mt-1 text-sm text-gray-400">Gain experience</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#feb908]">03</h3>
                  <p className="mt-1 text-sm text-gray-400">Build your career</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={internshipHero}
                alt="Young professionals participating in an internship"
                className="h-87.5 w-full rounded-2xl object-cover object-center shadow-2xl md:h-fit"
              />

              <div className="absolute -bottom-5 left-4 rounded-xl bg-white p-4 text-[#020932] shadow-xl sm:-bg-conic-210left-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-yellow-100 p-3 text-yellow-700">
                    <BriefcaseBusiness size={23} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Your Career Starts Here</p>
                    <p className="text-xs text-gray-500">
                      Learn. Experience. Grow.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-9xl px-5 py-16 md:px-12 lg:px-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-yellow-600">
              Internship Services
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#020932] md:text-4xl">
              More Than Just an Internship
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Talent45 helps students, graduates and early-career
              professionals access internship opportunities while
              developing the skills and professional profiles needed
              to navigate the world of work.
            </p>
          </div>
        </section>

        {/* INTERNSHIP OPPORTUNITIES */}
        <section
          id="internship-opportunities"
          className="bg-[#f7f8fc] px-5 py-16 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-9xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="font-bold uppercase tracking-widest text-yellow-600">
                  Find an Opportunity
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#020932]">
                  Available Internship Opportunities
                </h2>
                <p className="mt-3 text-gray-600">
                  Discover opportunities to learn, contribute and gain
                  valuable workplace experience.
                </p>
              </div>
              <Link
                to="/internships"
                className="flex items-center gap-2 font-bold text-[#020932] hover:text-yellow-600"
              >
                View All Internships <ArrowRight size={18} />
              </Link>
            </div>

            {/* SEARCH */}
            <div className="mt-9 flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-lg border px-4">
                <Search size={19} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search internship title, company or location..."
                  className="w-full py-3 text-sm outline-none"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border bg-white px-4 py-3 text-sm outline-none"
              >
                <option>All</option>
                <option>Technology</option>
                <option>Marketing</option>
                <option>Cloud Computing</option>
              </select>
            </div>

            {/* INTERNSHIP CARDS */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredInternships.map((internship) => (
                <div
                  key={internship.id}
                  className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                      <img
                        src={internship.logo}
                        alt={`${internship.company} logo`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-700">
                      Internship
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#020932]">
                    {internship.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-gray-500">
                    {internship.company}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    {internship.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-gray-100 pt-5 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} /> {internship.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} /> {internship.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <BriefcaseBusiness size={16} /> {internship.type}
                    </div>
                  </div>

                  <Link
                    to={`/internships/${internship.id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#020932] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                  >
                    View Opportunity <ArrowRight size={17} />
                  </Link>
                </div>
              ))}
            </div>

            {filteredInternships.length === 0 && (
              <div className="py-12 text-center text-gray-500">
                No matching internship opportunities found.
              </div>
            )}
          </div>
        </section>

        {/* PLACEMENT SERVICES */}
        <section className="px-5 py-20 md:px-12 lg:px-20">
          <div className="mx-auto grid max-w-9xl items-center gap-12 lg:grid-cols-2">
            <div>
              <img
                src={internshipPlacement}
                alt="Professional internship placement support"
                className="h-87.5 w-full rounded-2xl object-cover md:h-full"
              />
            </div>

            <div>
              <p className="font-bold uppercase tracking-widest text-yellow-600">
                Placement Assistance
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#020932] md:text-4xl">
                Need Help Finding an Internship Placement?
              </h2>
              <p className="mt-5 leading-8 text-gray-600">
                Our internship placement service helps connect eligible
                candidates with potential partner organisations based on
                their interests, skills and career goals.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Candidate registration and profile assessment",
                  "Identification of relevant placement opportunities",
                  "Coordination with partner organisations",
                  "Placement updates and support",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      className="mt-1 shrink-0 text-yellow-600"
                    />
                    <p className="text-sm text-gray-700">{item}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowPlacementForm(true)}
                className="mt-8 flex items-center gap-2 rounded-lg bg-[#feb908] px-6 py-3 font-bold text-[#020932] hover:bg-[#fea008]"
              >
                Register for Placement <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* CAREER SERVICES */}
        <section className="bg-[#020932] px-5 py-20 text-white md:px-12 lg:px-20">
          <div className="mx-auto max-w-9xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-bold uppercase tracking-widest text-[#feb908]">
                Career Development
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Prepare Yourself for the Workplace
              </h2>
              <p className="mt-4 leading-7 text-gray-300">
                Beyond internship placements, access professional
                services designed to improve your employability and
                career presentation.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-[#feb908]/60 hover:bg-white/10"
                  >
                    <div className="inline-flex rounded-xl bg-[#feb908] p-3 text-[#020932]">
                      <Icon size={25} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-300">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-gray-300"
                        >
                          <CheckCircle size={15} className="text-[#feb908]" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/career-services"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#feb908] hover:text-white"
                    >
                      Explore Service <ArrowRight size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="px-5 py-20 md:px-12 lg:px-20">
          <div className="mx-auto max-w-9xl">
            <div className="text-center">
              <p className="font-bold uppercase tracking-widest text-yellow-600">
                Simple Process
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#020932]">
                How It Works
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: ClipboardCheck,
                  number: "01",
                  title: "Register Your Profile",
                  text: "Create your account and provide your educational background, skills and career interests.",
                },
                {
                  icon: Search,
                  number: "02",
                  title: "Explore & Apply",
                  text: "Browse available internships or request placement support from Talent45.",
                },
                {
                  icon: GraduationCap,
                  number: "03",
                  title: "Prepare & Grow",
                  text: "Access career services, develop your skills and gain practical workplace experience.",
                },
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="relative rounded-xl border border-gray-100 p-7 text-center shadow-sm"
                  >
                    <span className="absolute right-5 top-5 text-3xl font-extrabold text-gray-100">
                      {step.number}
                    </span>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-50 text-yellow-700">
                      <Icon size={28} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#020932]">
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

        {/* FINAL CTA */}
        <section className="px-5 pb-20 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-9xl flex-col items-center justify-between gap-6 rounded-2xl bg-[#feb908] px-7 py-12 text-center md:flex-row md:px-12 md:text-left">
            <div>
              <h2 className="text-2xl font-bold text-[#020932] md:text-3xl">
                Ready to Take the Next Step?
              </h2>
              <p className="mt-3 max-w-xl text-sm text-[#020932]/80">
                Start exploring internship opportunities and prepare
                yourself for the world of work.
              </p>
            </div>

            <Link
              to="/register"
              className="flex shrink-0 items-center gap-2 rounded-lg bg-[#020932] px-6 py-3 font-bold text-white hover:bg-blue-900"
            >
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* PLACEMENT REGISTRATION MODAL */}
        {showPlacementForm && (
          <div className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
            <div className="my-8 w-full max-w-xl rounded-2xl bg-white p-6 text-[#020932] shadow-2xl md:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-yellow-600">
                    Talent45 Internship Services
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">
                    Placement Registration
                  </h3>
                </div>
                <button
                  onClick={() => setShowPlacementForm(false)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Registration form submitted for demonstration.");
                  setShowPlacementForm(false);
                }}
                className="mt-7 space-y-4"
              >
                <input
                  required
                  placeholder="Full name"
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <select
                  required
                  defaultValue=""
                  className="w-full rounded-lg border bg-white px-4 py-3 text-sm"
                >
                  <option value="" disabled>Preferred internship field</option>
                  <option>Web Development</option>
                  <option>Cloud Computing</option>
                  <option>Digital Marketing</option>
                  <option>Cybersecurity</option>
                  <option>Data Analytics</option>
                  <option>Other</option>
                </select>
                <input
                  required
                  placeholder="Educational qualification"
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <textarea
                  rows="3"
                  placeholder="Tell us about your internship interests and goals"
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-yellow-500"
                />
                <button className="w-full rounded-lg bg-[#020932] px-5 py-3 font-bold text-white hover:bg-blue-900">
                  Submit Registration
                </button>
                <p className="text-center text-xs text-gray-500">
                  Submitting this form does not guarantee an internship placement.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default InternshipServices;
