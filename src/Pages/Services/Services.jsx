
import {
  ArrowRight,
  Users,
  FolderSearch,
  UserStar,
  Handshake,
  BriefcaseBusiness,
  TrendingUp,
  Headset,
  CheckCircle2,
  Target,
  Building2,
  Sparkles,
  //   ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbars from "../../components/Navbar/Navbars";
import servicesImg from "../../assets/images/services-img.png"
import "./Services.css"
import Footer from "../../components/Footer/Footer";
import useScrollRestoration from "../../hooks/ScrollRestoration";

const services = [
  {
    id: "standard-recruitment",
    number: "01",
    title: "Standard Plus Recruitment",
    subtitle: "The right people for every role.",
    description:
      "Our Standard Plus Recruitment service helps organisations identify, attract and secure qualified professionals for entry-level, junior and mid-level positions.",
    icon: Users,
    features: [
      "Candidate sourcing and screening",
      "CV review and shortlisting",
      "Candidate assessment and interviews",
      "Recruitment coordination",
    ],
    audience: "Organisations looking to fill entry to mid-level positions.",
  },
  {
    id: "executive-search",
    number: "02",
    title: "Executive Search",
    subtitle: "Leadership that moves business forward.",
    description:
      "We help organisations identify experienced professionals and senior leaders who can drive strategy, strengthen operations and support long-term business growth.",
    icon: FolderSearch,
    features: [
      "Senior management talent sourcing",
      "Leadership candidate assessment",
      "Confidential search coordination",
      "Executive candidate shortlisting",
    ],
    audience: "Businesses recruiting senior managers and executives.",
  },
  {
    id: "vip-recruitment",
    number: "03",
    title: "VIP Recruitment",
    subtitle: "Exceptional talent for exceptional leadership.",
    description:
      "Our specialised VIP Recruitment service supports organisations seeking outstanding candidates for CEO, C-suite and board-level appointments.",
    icon: UserStar,
    features: [
      "Specialised executive talent sourcing",
      "Confidential recruitment process",
      "Leadership suitability assessment",
      "Dedicated recruitment coordination",
    ],
    audience: "Organisations filling critical executive and board positions.",
  },
  {
    id: "internship-placement",
    number: "04",
    title: "Internship Placement",
    subtitle: "Building the next generation of professionals.",
    description:
      "We connect students, graduates and early-career professionals with internship opportunities that provide practical experience and workplace exposure.",
    icon: Handshake,
    features: [
      "Internship placement assistance",
      "Candidate profile assessment",
      "Partner organisation coordination",
      "Internship application support",
    ],
    audience: "Students, graduates and organisations seeking interns.",
  },
  {
    id: "career-readiness",
    number: "05",
    title: "Career Readiness",
    subtitle: "Present your potential with confidence.",
    description:
      "Our career readiness services help job seekers improve their professional presentation, strengthen their applications and prepare for employment opportunities.",
    icon: BriefcaseBusiness,
    features: [
      "CV and resume revamp",
      "LinkedIn profile optimisation",
      "Interview preparation",
      "Career guidance and job readiness",
    ],
    audience: "Job seekers, graduates and professionals seeking career growth.",
  },
  {
    id: "sales-outsourcing",
    number: "06",
    title: "Sales Outsourcing",
    subtitle: "Build stronger sales operations.",
    description:
      "We help businesses strengthen their sales operations by providing dedicated sales professionals who support customer acquisition, lead generation and business development.",
    icon: TrendingUp,
    features: [
      "Sales personnel sourcing and placement",
      "Lead generation support",
      "Customer acquisition support",
      "Sales team recruitment and coordination",
    ],
    audience: "Businesses looking to expand or strengthen their sales teams.",
  },
  {
    id: "customer-support-outsourcing",
    number: "07",
    title: "Customer Support Outsourcing",
    subtitle: "Better support. Stronger relationships.",
    description:
      "We help organisations deliver better customer experiences through dedicated customer support personnel who manage enquiries, provide assistance and support customer relationships.",
    icon: Headset,
    features: [
      "Customer support personnel sourcing",
      "Customer enquiry management",
      "Customer service team placement",
      "Support operations coordination",
    ],
    audience: "Businesses looking to improve customer service delivery.",
  },
];

function Services() {
  useScrollRestoration("talent45_jobs_scroll");
  return (
    <div>
      <Navbars />
      <main className="bg-white font-regular-font">

        {/* HERO SECTION */}
        {/* <section className="relative overflow-hidden bg-[#020932] px-5 py-20 text-white md:px-12 lg:px-20 lg:py-28">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#feb908]">
                <Sparkles size={15} />
                WHAT WE DO
              </div>

              <h1 className="font-bold-font text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Solutions Designed
                <br />
                Around Your
                <span className="text-[#feb908]"> Success.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100/75 md:text-lg">
                From finding exceptional talent to strengthening your
                business operations and preparing professionals for the
                workplace, Talent45 provides solutions that help people
                and organisations move forward.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#all-services"
                  className="flex items-center gap-3 rounded-lg bg-[#feb908] px-7 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                >
                  Explore Our Services
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/employer"
                  className="rounded-lg border border-white/40 px-7 py-4 text-sm font-semibold transition hover:bg-white/10"
                >
                  Work With Us
                </Link>
              </div>

            </div>


            <div className="mt-16 grid grid-cols-1 gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">

              <div className="flex items-center gap-3">
                <Users className="text-[#feb908]" size={24} />
                <div>
                  <p className="font-bold">Talent Solutions</p>
                  <p className="mt-1 text-xs text-blue-100/60">
                    Connecting people with opportunities
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Building2 className="text-[#feb908]" size={24} />
                <div>
                  <p className="font-bold">Business Solutions</p>
                  <p className="mt-1 text-xs text-blue-100/60">
                    Supporting organisational growth
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Target className="text-[#feb908]" size={24} />
                <div>
                  <p className="font-bold">Career Development</p>
                  <p className="mt-1 text-xs text-blue-100/60">
                    Preparing professionals for success
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section> */}


        <section className="relative isolate overflow-hidden bg-[#020932] px-5 py-20 text-white md:px-12 lg:px-20 lg:py-28">

          {/* HERO BACKGROUND IMAGE */}
          <img
            src={servicesImg}
            alt="Professionals collaborating in a modern office"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#020932] via-[#020932]/95 to-[#020932]/55" />

          <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute -bottom-40 left-0 -z-10 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-9xl">
            <div className="max-w-3xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#feb908]">
                <Sparkles size={15} />
                WHAT WE DO
              </div>

              <h1 className="font-bold-font text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Solutions Designed
                <br />
                Around Your
                <span className="text-[#feb908]"> Success.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100/75 md:text-lg">
                From finding exceptional talent to strengthening your
                business operations and preparing professionals for the
                workplace, Talent45 provides solutions that help people
                and organisations move forward.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById("all-services")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="flex items-center gap-3 rounded-lg bg-[#feb908] px-7 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                >
                  Explore Our Services
                  <ArrowRight size={18} />
                </button>

                <Link
                  to="/employer"
                  className="rounded-lg border border-white/40 px-7 py-4 text-sm font-semibold transition hover:bg-white/10"
                >
                  Work With Us
                </Link>
              </div>

            </div>

            {/* HERO TRUST STRIP */}
            <div className="mt-16 grid grid-cols-1 gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">

              <div className="flex items-center gap-3">
                <Users className="text-[#feb908]" size={24} />
                <div>
                  <p className="font-bold">Talent Solutions</p>
                  <p className="mt-1 text-xs text-blue-100/60">
                    Connecting people with opportunities
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Building2 className="text-[#feb908]" size={24} />
                <div>
                  <p className="font-bold">Business Solutions</p>
                  <p className="mt-1 text-xs text-blue-100/60">
                    Supporting organisational growth
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Target className="text-[#feb908]" size={24} />
                <div>
                  <p className="font-bold">Career Development</p>
                  <p className="mt-1 text-xs text-blue-100/60">
                    Preparing professionals for success
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* INTRODUCTION */}
        <section className="px-5 py-16 md:px-12 lg:px-20">
          <div className="mx-auto max-w-9xl text-center">
            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
              Our Expertise
            </p>

            <h2 className="mt-3 font-sub-heading-font text-3xl font-bold text-[#020932] md:text-4xl">
              Comprehensive Solutions for
              <span className="text-blue-700"> People & Businesses</span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-gray-600 md:text-base">
              We bring recruitment, talent development and business support
              services together to help organisations find the right people
              and individuals build meaningful careers.
            </p>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section
          id="all-services"
          className="bg-[#f5f7fc] px-5 py-16 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-9xl">

            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
                  Explore What We Offer
                </p>
                <h2 className="mt-3 font-sub-heading-font text-3xl font-bold text-[#020932] md:text-4xl">
                  Our Services
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">
                  Discover the right solution for your recruitment,
                  workforce and career development needs.
                </p>
              </div>

              {/* <span className="text-sm font-semibold text-blue-800">
              07 Professional Services
            </span> */}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                  >

                    <div className="flex items-start justify-between">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#feb908] text-[#020932] transition group-hover:bg-[#020932] group-hover:text-[#feb908]">
                        <Icon size={31} strokeWidth={1.8} />
                      </div>

                      <span className="font-sub-heading-font text-3xl font-bold text-gray-100">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-7 font-sub-heading-font text-xl font-bold text-[#020932]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-blue-700">
                      {service.subtitle}
                    </p>

                    <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">
                      {service.description}
                    </p>

                    <div className="mt-6 border-t border-gray-100 pt-5">
                      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#020932]">
                        What We Offer
                      </p>

                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-gray-600"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-blue-700"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 rounded-lg bg-blue-50 p-4">
                      <p className="text-xs font-bold text-[#020932]">
                        Ideal for
                      </p>
                      <p className="mt-2 text-xs leading-6 text-gray-600">
                        {service.audience}
                      </p>
                    </div>

                    <Link
                      to={`/services-contact?service=${service.id}`}
                      className="mt-6 flex items-center justify-between rounded-lg bg-[#020932] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                    >
                      Enquire About This Service
                      <ArrowRight size={18} />
                    </Link>

                  </article>
                );
              })}

            </div>
          </div>
        </section>

        {/* WHY TALENT45 */}
        <section className="px-5 py-20 md:px-12 lg:px-20">
          <div className="mx-auto grid max-w-9xl items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
                Why Talent45
              </p>

              <h2 className="mt-4 font-sub-heading-font text-3xl font-bold leading-tight text-[#020932] md:text-4xl">
                A Partner in Your
                <span className="text-blue-700"> Growth Journey.</span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-600 md:text-base">
                We understand that every organisation and professional
                has unique needs. Our services are designed to address
                those needs through practical recruitment, workforce
                and career development solutions.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Solutions tailored to your needs",
                  "Focus on quality and professional standards",
                  "Support for individuals and organisations",
                  "A comprehensive approach to talent and business growth",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={21}
                      className="mt-0.5 shrink-0 text-blue-700"
                    />
                    <p className="text-sm font-semibold text-gray-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#020932] p-8 text-white md:p-10">
              <Sparkles size={35} className="text-[#feb908]" />

              <h3 className="mt-6 font-sub-heading-font text-2xl font-bold leading-snug md:text-3xl">
                The right people.
                <br />
                The right support.
                <br />
                The right solutions.
              </h3>

              <p className="mt-5 text-sm leading-7 text-blue-100/70">
                Whether you are looking to recruit exceptional talent,
                outsource business functions or advance your career,
                Talent45 is ready to support your next step.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#feb908] px-6 py-3.5 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
              >
                Speak With Our Team
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 pb-20 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-9xl flex-col items-center justify-between gap-6 rounded-2xl bg-[#feb908] px-7 py-12 text-center md:flex-row md:px-12 md:text-left">

            <div>
              <h2 className="font-sub-heading-font text-2xl font-bold text-[#020932] md:text-3xl">
                Let's Find the Right Solution for You.
              </h2>
              <p className="mt-3 text-sm text-[#020932]/75">
                Tell us what you need and let's work towards the right outcome.
              </p>
            </div>

            <Link
              to="/contact"
              className="flex shrink-0 items-center gap-3 rounded-lg bg-[#020932] px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-900"
            >
              Contact Talent45
              <ArrowRight size={18} />
            </Link>

          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default Services;
