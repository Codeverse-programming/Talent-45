
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  BriefcaseBusiness,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import { InternshipsApi } from "./InternshipsApi";
import Navbars from "../../components/Navbar/Navbars";
import Footer from "../../components/Footer/Footer";
import useScrollRestoration from "../../hooks/ScrollRestoration";
import InternhsipImg from "../../assets/images/internship.png"

function InternshipList() {
  useScrollRestoration("talent45_jobs_scroll");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [workMode, setWorkMode] = useState("All");

  const categories = [
    "All",
    "Technology",
    "Marketing",
    "Design",
    "Data",
    "Business",
    "Finance",
  ];

  const filteredInternships = useMemo(() => {
    return InternshipsApi.filter((internship) => {
      const searchMatch =
        internship.title.toLowerCase().includes(search.toLowerCase()) ||
        internship.company.toLowerCase().includes(search.toLowerCase()) ||
        internship.location.toLowerCase().includes(search.toLowerCase());

      const categoryMatch =
        category === "All" || internship.category === category;

      const workModeMatch =
        workMode === "All" || internship.workMode === workMode;

      return searchMatch && categoryMatch && workModeMatch;
    });
  }, [search, category, workMode]);

  return (
    <div>
      <Navbars />
      <main className="bg-[#f5f7fc] font-regular-font">

        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#020932] px-5 pt-30 pb-16 text-white md:px-12 lg:px-20 lg:pt-34">

          {/* Background Image */}
          <img
            src={InternhsipImg}
            alt="Young professionals collaborating during an internship"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#020932] via-[#020932]/90 to-[#020932]/40" />

          {/* Decorative Blur */}
          <div className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative mx-auto max-w-9xl">

            <p className="mb-5 text-sm font-bold uppercase tracking-[3px] text-[#feb908]">
              Build Your Future
            </p>

            <h1 className="max-w-3xl font-bold-font text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Find an Internship.
              <br />
              <span className="text-[#feb908]">Gain Real Experience.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/90 md:text-lg">
              Explore internship opportunities across different industries,
              develop practical skills and take your first steps towards
              a rewarding career.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-blue-100/90">
              <span>15 Opportunities</span>
              <span className="text-[#feb908]">•</span>
              <span>Multiple Industries</span>
              <span className="text-[#feb908]">•</span>
              <span>Remote, Hybrid and On-site</span>
            </div>

          </div>
        </section>

        {/* LISTINGS */}
        <section className="px-5 py-14 md:px-12 lg:px-20 lg:py-20">

          <div className="mx-auto max-w-9xl">

            <div className="mb-9">
              <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
                Explore Opportunities
              </p>

              <h2 className="mt-3 font-sub-heading-font text-3xl font-bold text-[#020932] md:text-4xl">
                Available Internships
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Discover opportunities that match your interests and career goals.
              </p>
            </div>

            {/* SEARCH AND FILTERS */}
            <div className="mb-10 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:p-5">

              <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_220px_200px]">

                <div className="relative">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search internship, company or location..."
                    className="w-full rounded-lg border border-gray-200 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-600 outline-none focus:border-blue-700"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item === "All" ? "All Categories" : item}
                    </option>
                  ))}
                </select>

                <select
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-600 outline-none focus:border-blue-700"
                >
                  <option value="All">All Work Modes</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>

              </div>
            </div>

            {/* RESULT COUNT */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-bold text-[#020932]">
                  {filteredInternships.length}
                </span>{" "}
                internship opportunities
              </p>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <SlidersHorizontal size={16} />
                Filter opportunities
              </div>
            </div>

            {/* INTERNSHIP CARDS */}
            {filteredInternships.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                {filteredInternships.map((internship) => (
                  <div
                    key={internship.id}
                    className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* LOGO AND BADGE */}
                    <div className="flex items-start justify-between">

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-xl ${internship.logoColor} text-xl font-bold text-white`}
                      >
                        {internship.logoText}
                      </div>

                      <span className="rounded-full bg-yellow-50 px-4 py-2 text-xs font-semibold text-yellow-800">
                        Internship
                      </span>

                    </div>

                    {/* JOB DETAILS */}
                    <div className="mt-7 flex-1">

                      <h3 className="font-sub-heading-font text-xl font-bold leading-snug text-[#020932]">
                        {internship.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-gray-500">
                        {internship.company}
                      </p>

                      <p className="mt-5 text-sm leading-7 text-gray-600">
                        {internship.description}
                      </p>

                    </div>

                    {/* META */}
                    <div className="mt-6 space-y-4 border-t border-gray-100 pt-6">

                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <MapPin size={19} />
                        {internship.location}
                      </div>

                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <Clock size={19} />
                        {internship.duration}
                      </div>

                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <BriefcaseBusiness size={19} />
                        {internship.workMode}
                      </div>

                    </div>

                    {/* BUTTON */}
                    <Link
                      to={`/internships/${internship.id}`}
                      className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg bg-[#020932] px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
                    >
                      View Opportunity
                      <ArrowRight size={19} />
                    </Link>

                  </div>
                ))}

              </div>
            ) : (
              <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                <Search size={38} className="mx-auto text-gray-400" />

                <h3 className="mt-5 font-sub-heading-font text-xl font-bold text-[#020932]">
                  No internships found
                </h3>

                <p className="mt-3 text-sm text-gray-500">
                  Try another search term or change your filters.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setWorkMode("All");
                  }}
                  className="mt-6 rounded-lg bg-[#feb908] px-6 py-3 text-sm font-bold text-[#020932] hover:bg-[#fea008]"
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>
        </section>

        {/* PLACEMENT ASSISTANCE CTA */}
        <section className="px-5 pb-16 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-9xl flex-col items-center justify-between gap-6 rounded-2xl bg-[#020932] px-7 py-10 text-center text-white md:flex-row md:px-12 md:text-left">

            <div>
              <h2 className="font-sub-heading-font text-2xl font-bold md:text-3xl">
                Need Help Finding the Right Opportunity?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100/70">
                Explore Talent45 internship placement and career readiness
                support to help you prepare for your next step.
              </p>
            </div>

            <Link
              to="/internship-services"
              className="flex shrink-0 items-center gap-3 rounded-lg bg-[#feb908] px-6 py-4 text-sm font-bold text-[#020932] hover:bg-[#fea008]"
            >
              Explore Placement Services
              <ArrowRight size={18} />
            </Link>

          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default InternshipList;
