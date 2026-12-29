
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  BriefcaseBusiness,
  CheckCircle2,
  Building2,
  GraduationCap,
} from "lucide-react";
import { InternshipsApi } from "../InternshipList/InternshipsApi";
import { useNavigate } from "react-router-dom";
import useScrollRestoration from "../../hooks/ScrollRestoration";
import Footer from "../../components/Footer/Footer";
import Navbars from "../../components/Navbar/Navbars";

function InternshipDetails() {
  useScrollRestoration("talent45_jobs_scroll");
  const navigate = useNavigate();

  const { id } = useParams();

  const internship = InternshipsApi.find(
    (item) => item.id === Number(id)
  );

  if (!internship) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h2 className="font-sub-heading-font text-2xl font-bold text-[#020932]">
          Internship Not Found
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          This internship opportunity may no longer be available.
        </p>

        <Link
          to="/internships"
          className="mt-6 rounded-lg bg-[#020932] px-6 py-3 text-sm font-bold text-white"
        >
          Browse Internships
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Navbars />
      <main className="bg-[#f5f7fc] font-regular-font">

        {/* HEADER */}
        <section className="bg-[#020932] px-5 pt-30 pb-20 text-white md:px-12 lg:px-20">

          <div className="mx-auto max-w-9xl">

            <Link
              to="/internships"
              className="mb-9 inline-flex items-center gap-2 text-sm text-blue-100/70 transition hover:text-[#feb908]"
            >
              <ArrowLeft size={17} />
              <button className=" flex items-center" onClick={() => navigate(-1)}>Back to Internships </button>
            </Link>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

              <div
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${internship.logoColor} text-3xl font-bold text-white`}
              >
                {internship.logoText}
              </div>

              <div className="flex-1">

                <span className="inline-flex rounded-full bg-[#feb908]/15 px-4 py-2 text-xs font-semibold text-[#feb908]">
                  Internship Opportunity
                </span>

                <h1 className="mt-4 font-bold-font text-3xl font-bold leading-tight md:text-4xl">
                  {internship.title}
                </h1>

                <p className="mt-3 flex items-center gap-2 text-blue-100/70">
                  <Building2 size={18} />
                  {internship.company}
                </p>

              </div>

            </div>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-blue-100/80">

              <span className="flex items-center gap-2">
                <MapPin size={18} />
                {internship.location}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={18} />
                {internship.duration}
              </span>

              <span className="flex items-center gap-2">
                <BriefcaseBusiness size={18} />
                {internship.workMode}
              </span>

              <span className="flex items-center gap-2">
                <GraduationCap size={18} />
                {internship.category}
              </span>

            </div>

          </div>
        </section>

        {/* CONTENT */}
        <section className="px-5 py-14 md:px-12 lg:px-20 lg:py-16">

          <div className="mx-auto grid max-w-9xl items-start gap-8 lg:grid-cols-[1fr_350px]">

            {/* LEFT CONTENT */}
            <div className="space-y-7">

              {/* ABOUT */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

                <h2 className="font-sub-heading-font text-2xl font-bold text-[#020932]">
                  About This Internship
                </h2>

                <p className="mt-5 text-sm leading-8 text-gray-600">
                  {internship.about}
                </p>

              </div>

              {/* RESPONSIBILITIES */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Key Responsibilities
                </h2>

                <ul className="mt-6 space-y-4">

                  {internship.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-1 shrink-0 text-blue-700"
                      />
                      <p className="text-sm leading-7 text-gray-600">
                        {item}
                      </p>
                    </li>
                  ))}

                </ul>

              </div>

              {/* REQUIREMENTS */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Requirements and Qualifications
                </h2>

                <ul className="mt-6 space-y-4">

                  {internship.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-1 shrink-0 text-blue-700"
                      />
                      <p className="text-sm leading-7 text-gray-600">
                        {item}
                      </p>
                    </li>
                  ))}

                </ul>

              </div>

              {/* BENEFITS */}
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">

                <h2 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  What You Will Gain
                </h2>

                <ul className="mt-6 space-y-4">

                  {internship.benefits.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-1 shrink-0 text-green-600"
                      />
                      <p className="text-sm leading-7 text-gray-600">
                        {item}
                      </p>
                    </li>
                  ))}

                </ul>

              </div>

            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="lg:sticky lg:top-24">

              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <h3 className="font-sub-heading-font text-xl font-bold text-[#020932]">
                  Internship Summary
                </h3>

                <div className="mt-7 space-y-6">

                  <div>
                    <p className="text-xs text-gray-400">Organisation</p>
                    <p className="mt-2 text-sm font-semibold text-[#020932]">
                      {internship.company}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="mt-2 text-sm font-semibold text-[#020932]">
                      {internship.location}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Duration</p>
                    <p className="mt-2 text-sm font-semibold text-[#020932]">
                      {internship.duration}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Work Arrangement</p>
                    <p className="mt-2 text-sm font-semibold text-[#020932]">
                      {internship.workMode}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Category</p>
                    <p className="mt-2 text-sm font-semibold text-[#020932]">
                      {internship.category}
                    </p>
                  </div>

                </div>

                <Link
                  to={`/internships/${internship.id}/apply`}
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#feb908] px-5 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                >
                  Apply for Internship
                  <ArrowRight size={18} />
                </Link>

                <p className="mt-4 text-center text-xs leading-6 text-gray-400">
                  Review the internship requirements before submitting
                  your application.
                </p>

              </div>

            </aside>

          </div>

        </section>

      </main>
      <Footer />
    </div>
  );
}

export default InternshipDetails;
