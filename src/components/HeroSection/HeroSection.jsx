
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  //   ChevronDown,
  Sparkles,
  ShieldCheck,
  Users,
} from "lucide-react";
import heroImg from "../../assets/images/new-hero-bg.png"

function HeroSection() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/jobs?search=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#020932] text-white">
      <div className=" mt-20">
        <div className="pointer-events-none absolute -left-40 top-10 h-112.5 w-112.5 rounded-full bg-blue-700/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-100 w-100 rounded-full bg-yellow-500/10 blur-[120px]" />

        <div className="relative mx-auto grid min-h-162.5 max-w-360 gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20">

          {/* LEFT CONTENT */}
          <div className="relative z-10" data-aos="fade-right" data-aos-duration="1000">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#feb908]" />
              <span className="text-xs font-semibold tracking-wide font-regular-font text-[#feb908] sm:text-sm">
                Connecting Talent. Creating Opportunities.
              </span>
            </div>

            <h1 className="max-w-5xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[62px] font-regular-font">
              The Right Talent.
              <br />
              <span className="text-[#feb908]">
                The Right Opportunity.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 font-sub-heading-font text-blue-100/75 sm:text-lg">
              We connect exceptional professionals with forward-thinking
              organisations, creating meaningful opportunities and building
              a stronger future of work.
            </p>

            {/* SEARCH PANEL */}
            <form
              onSubmit={handleSearch}
              className="mt-9 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/20 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3">
                <Search size={21} className="shrink-0 text-gray-500" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Job title, skill or keyword"
                  className="w-full min-w-0 font-sub-heading-font bg-transparent text-sm text-[#020932] outline-none placeholder:text-gray-400"
                />
              </div>

              <div className="hidden h-10 w-px bg-gray-200 sm:block" />

              <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3">
                <MapPin size={21} className="shrink-0 text-gray-500" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location or employment type"
                  className="w-full min-w-0 font-sub-heading-font bg-transparent text-sm text-[#020932] outline-none placeholder:text-gray-400"
                />
              </div>

              <button
                type="submit"
                className="flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#feb908] px-7 py-4 text-sm font-regular-font font-bold text-[#020932] transition hover:bg-[#fea008]"
              >
                Find Jobs
                <ArrowRight size={19} />
              </button>
            </form>

            {/* ACTION BUTTONS */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/employer"
                className="flex items-center gap-2 rounded-lg bg-[#feb908] px-6 py-3.5 text-sm font-bold text-[#020932] font-regular-font transition hover:-translate-y-0.5 hover:bg-[#fea008]"
              >
                Post a Vacancy
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/employer"
                className="rounded-lg border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition font-regular-font hover:border-[#feb908] hover:bg-white/10"
              >
                Hire Talent
              </Link>
            </div>

            {/* TRUST INDICATORS */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-white/10 p-2.5">
                  <Users size={19} className="text-[#feb908]" />
                </div>
                <div>
                  <p className="text-sm font-bold font-sub-heading-font">Talent Focused</p>
                  <p className="text-xs text-blue-100/60 font-regular-font">
                    People. Potential. Progress.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-white/10 p-2.5">
                  <ShieldCheck size={19} className="text-[#feb908]" />
                </div>
                <div>
                  <p className="text-sm font-bold font-sub-heading-font">Quality Driven</p>
                  <p className="text-xs text-blue-100/60 font-regular-font">
                    Recruitment you can trust.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative mx-auto w-full max-w-145 lg:ml-auto" data-aos="fade-left"  data-aos-duration="1000">

            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#10245a] p-2 shadow-2xl shadow-black/30">
              <img
                src={heroImg}
                alt="Professionals representing Talent45"
                className="h-95 w-full rounded-[22px] object-cover object-center sm:h-120 lg:h-130"
              />

              {/* Image overlay */}
              <div className="absolute inset-x-2 bottom-2 rounded-b-[22px] bg-linear-to-t from-[#020932]/95 via-[#020932]/50 to-transparent px-6 pb-6 pt-20">
                <p className="text-xs font-semibold font-regular-font uppercase tracking-[3px] text-[#feb908]">
                  Talent meets opportunity
                </p>
                <h3 className="mt-2 text-xl font-sub-heading-font font-bold text-white sm:text-2xl">
                  Building careers.
                  <br />
                  Empowering organisations.
                </h3>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -right-3 top-10 hidden rounded-xl border border-white/10 bg-white p-4 text-[#020932] shadow-xl sm:block md:-right-7">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-yellow-100 p-2.5">
                  <Sparkles size={20} className="text-yellow-700" />
                </div>
                <div>
                  <p className="text-sm font-bold font-sub-heading-font">Your Next Opportunity</p>
                  <p className="mt-1 text-xs text-gray-500 font-regular-font">
                    Starts with Talent45
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute bottom-10 -left-5 -z-10 h-32 w-32 rounded-full border border-[#feb908]/30" />
          </div>
        </div>
      </div>

      {/* Background decoration */}
    </section>
  );
}

export default HeroSection;
