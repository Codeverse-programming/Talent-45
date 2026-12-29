
import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
  BriefcaseBusiness,
  CheckCircle2,
  Building2,
  UserRound,
} from "lucide-react";
import useScrollRestoration from "../../hooks/ScrollRestoration";
import Navbars from "../../components/Navbar/Navbars";
import ContactImg from "../../assets/images/Contact.png";
import Footer from "../../components/Footer/Footer";

const serviceOptions = [
  { value: "standard-recruitment", label: "Standard Plus Recruitment" },
  { value: "executive-search", label: "Executive Search" },
  { value: "vip-recruitment", label: "VIP Recruitment" },
  { value: "internship-placement", label: "Internship Placement" },
  { value: "career-readiness", label: "Career Readiness" },
  { value: "sales-outsourcing", label: "Sales Outsourcing" },
  {
    value: "customer-support-outsourcing",
    label: "Customer Support Outsourcing",
  },
  { value: "general-enquiry", label: "General Enquiry" },
];

function ServicesContact() {
  useScrollRestoration("talent45_home_scroll");
  const [searchParams] = useSearchParams();

  const selectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organisation: "",
    enquiryType: selectedService,
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    console.log("Contact enquiry:", formData);

    setSubmitted(true);
  };

  return (
    <div>
      <Navbars />
      <main className="bg-white font-regular-font">

        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden bg-[#020932] px-5 pt-30 pb-16 text-white md:px-12 lg:px-20 lg:pt-34">

          {/* Background Image */}
          <img
            src={ContactImg}
            alt="Talent45 customer support representative"
            className="absolute inset-0 z-0 h-full w-full object-cover object-top"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 z-10 bg-linear-to-r from-[#020932] via-[#020932]/90 to-[#020932]/40" />

          {/* Decorative Blur Effects */}
          <div className="absolute -right-32 -top-32 z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="absolute -bottom-40 left-0 z-10 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />

          {/* Content */}
          <div className="relative z-20 mx-auto max-w-9xl">

            <div className="max-w-3xl">

              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#feb908]">
                <MessageCircle size={16} />
                WE WOULD LOVE TO HEAR FROM YOU
              </p>

              <h1 className="font-bold-font text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Let's Start a
                <span className="text-[#feb908]"> Conversation.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/90 md:text-lg">
                Whether you're looking for exceptional talent, need
                recruitment support or want to explore our career
                services, we're here to help you find the right solution.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-blue-100/90">
                <span>Have a question?</span>
                <span className="h-1 w-1 rounded-full bg-[#feb908]" />
                <span>Need a service?</span>
                <span className="h-1 w-1 rounded-full bg-[#feb908]" />
                <span>Let's connect.</span>
              </div>

            </div>

          </div>
        </section>

        {/* CONTACT INFORMATION AND FORM */}
        <section className="px-5 py-16 md:px-12 lg:px-20 lg:py-20">

          <div className="mx-auto grid max-w-9xl gap-10 lg:grid-cols-[0.85fr_1.4fr]">

            {/* LEFT CONTACT INFORMATION */}
            <div>

              <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
                Contact Information
              </p>

              <h2 className="mt-3 font-sub-heading-font text-3xl font-bold text-[#020932]">
                Get in Touch With Us
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                We're always happy to discuss your recruitment needs,
                business requirements and career development goals.
                Send us a message and our team will be ready to assist.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-9 space-y-6">

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Email Address
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      [Your official email address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Phone Number
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      [Your official contact number]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Our Location
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      [Your business address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Business Hours
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Monday – Friday
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      [Your business operating hours]
                    </p>
                  </div>
                </div>

              </div>

              {/* EMPLOYER CTA */}
              <div className="mt-10 rounded-2xl bg-[#020932] p-6 text-white">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#feb908] text-[#020932]">
                  <Building2 size={24} />
                </div>

                <h3 className="mt-5 font-sub-heading-font text-xl font-bold">
                  Looking to Hire?
                </h3>

                <p className="mt-3 text-sm leading-7 text-blue-100/70">
                  Let Talent45 help you find the right professionals
                  for your organisation.
                </p>

                <Link
                  to="/employer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#feb908] hover:text-white"
                >
                  Visit Employer Portal
                  <ArrowRight size={17} />
                </Link>
              </div>

            </div>

            {/* RIGHT CONTACT FORM */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-8 lg:p-10">

              {submitted ? (

                <div className="flex min-h-125 flex-col items-center justify-center text-center">

                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 size={42} />
                  </div>

                  <h2 className="mt-6 font-sub-heading-font text-2xl font-bold text-[#020932]">
                    Thank You for Reaching Out!
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-7 text-gray-600">
                    Your enquiry has been prepared successfully.
                    Once the contact form is connected to the backend,
                    your message will be delivered to the Talent45 team.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        organisation: "",
                        enquiryType: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-8 rounded-lg bg-[#020932] px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                  >
                    Send Another Message
                  </button>

                </div>

              ) : (

                <>
                  <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
                      Send Us a Message
                    </p>

                    <h2 className="mt-3 font-sub-heading-font text-2xl font-bold text-[#020932] md:text-3xl">
                      How Can We Help You?
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      Complete the form below and tell us what you need.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">

                    {/* NAME AND EMAIL */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#020932]">
                          Full Name *
                        </label>

                        <div className="relative">
                          <UserRound
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                          />
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            placeholder="Enter your full name"
                            className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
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
                          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                    </div>

                    {/* PHONE AND ORGANISATION */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#020932]">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#020932]">
                          Organisation
                        </label>

                        <input
                          type="text"
                          name="organisation"
                          value={formData.organisation}
                          onChange={handleChange}
                          placeholder="Company name (if applicable)"
                          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                    </div>

                    {/* ENQUIRY TYPE */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#020932]">
                        What Service Are You Interested In? *
                      </label>

                      <select
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="" disabled>
                          Select a service
                        </option>

                        {serviceOptions.map((service) => (
                          <option key={service.value} value={service.value}>
                            {service.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* SUBJECT */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#020932]">
                        Subject *
                      </label>

                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Enter your enquiry subject"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[#020932]">
                        Your Message *
                      </label>

                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us more about how we can assist you..."
                        className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#feb908] px-6 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                    >
                      Send Message
                      <Send size={18} />
                    </button>

                    <p className="text-center text-xs leading-6 text-gray-400">
                      By submitting this form, you agree that Talent45
                      may use the information provided to respond to your enquiry.
                    </p>

                  </form>
                </>
              )}

            </div>

          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-[#f5f7fc] px-5 py-16 md:px-12 lg:px-20">
          <div className="mx-auto max-w-9xl rounded-2xl bg-[#020932] px-7 py-12 text-center text-white md:px-12">

            <BriefcaseBusiness
              size={35}
              className="mx-auto text-[#feb908]"
            />

            <h2 className="mt-5 font-sub-heading-font text-2xl font-bold md:text-3xl">
              Let's Build Something Great Together.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100/70">
              From recruitment and outsourcing to career development,
              Talent45 is ready to support your next opportunity.
            </p>

            <Link
              to="/services"
              className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#feb908] px-7 py-3.5 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
            >
              Explore Our Services
              <ArrowRight size={18} />
            </Link>

          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default ServicesContact;
