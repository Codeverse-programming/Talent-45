
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  //   Linkedin,
  //   Facebook,
  //   Instagram,
} from "lucide-react";

import { FaLinkedinIn, FaFacebook, FaInstagram } from "react-icons/fa6";
import useScrollRestoration from "../../hooks/ScrollRestoration";
import ContactImg from "../../assets/images/Contact.png"
import Navbars from "../../components/Navbar/Navbars";
import Footer from "../../components/Footer/Footer";

function Contact() {
  useScrollRestoration("talent45_jobs_scroll");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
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

    // Temporary frontend demonstration.
    console.log("Contact enquiry:", formData);

    setSubmitted(true);
  };

  return (
    <div>
      <Navbars />
      <main className="bg-white font-regular-font">

        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden bg-[#020932] px-5 pt-30 pb-16 text-white md:px-12 lg:px-20 lg:pt-34 lg:pb-20">

          {/* Background Image */}
          <img
            src={ContactImg}
            alt="Talent45 customer support representative ready to assist visitors"
            className="absolute inset-0 z-0 h-full w-full object-cover object-top"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 z-10 bg-linear-to-r from-[#020932] via-[#020932]/90 to-[#020932]/40" />

          {/* Decorative Blur */}
          <div className="absolute -right-20 -top-32 z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

          {/* Content */}
          <div className="relative z-20 mx-auto max-w-79xl">

            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#feb908]/30 bg-[#feb908]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#feb908]">
              <MessageCircle size={16} />
              CONTACT TALENT45
            </p>

            <h1 className="max-w-3xl font-bold-font text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              We're Here to
              <span className="text-[#feb908]"> Connect.</span>
              <br />
              Let's Talk.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100/90 md:text-lg">
              Have a question, need assistance or want to learn more
              about Talent45? We'd love to hear from you. Reach out
              and let's start a conversation.
            </p>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="px-5 py-16 md:px-12 lg:px-20 lg:py-20">

          <div className="mx-auto grid max-w-9xl gap-12 lg:grid-cols-2">

            {/* LEFT SIDE */}
            <div>

              <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
                Get in Touch
              </p>

              <h2 className="mt-4 font-sub-heading-font text-3xl font-bold leading-snug text-[#020932] md:text-4xl">
                We'd Be Happy to
                <span className="text-blue-700"> Hear From You.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-8 text-gray-600 md:text-base">
                At Talent45, we believe meaningful connections create
                opportunities. Whether you're an individual, organisation
                or business partner, our team is available to assist you.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-10 space-y-7">

                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Mail size={24} />
                  </div>

                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Email Us
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      [Official Talent45 email address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Phone size={24} />
                  </div>

                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Call Us
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      [Official Talent45 phone number]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <MapPin size={24} />
                  </div>

                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Visit Us
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      [Official Talent45 business address]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Clock size={24} />
                  </div>

                  <div>
                    <h3 className="font-sub-heading-font font-bold text-[#020932]">
                      Working Hours
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Monday – Friday
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      [Official business hours]
                    </p>
                  </div>
                </div>

              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-10 border-t border-gray-100 pt-7">

                <h3 className="font-sub-heading-font font-bold text-[#020932]">
                  Connect With Us
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Follow Talent45 for updates and opportunities.
                </p>

                <div className="mt-5 flex gap-3">

                  {[
                    { icon: FaLinkedinIn, link: "#", label: "LinkedIn" },
                    { icon: FaFacebook, link: "#", label: "Facebook" },
                    { icon: FaInstagram, link: "#", label: "Instagram" },
                  ].map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.link}
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#020932] text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}

                </div>
              </div>

            </div>

            {/* RIGHT SIDE - CONTACT FORM */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-8 lg:p-10">

              {submitted ? (

                <div className="flex min-h-112.5 flex-col items-center justify-center text-center">

                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 size={42} />
                  </div>

                  <h2 className="mt-6 font-sub-heading-font text-2xl font-bold text-[#020932]">
                    Thank You!
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-7 text-gray-600">
                    Thank you for reaching out to Talent45.
                    Your message has been prepared successfully.
                    We look forward to connecting with you.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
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
                      Send an Enquiry
                    </p>

                    <h2 className="mt-3 font-sub-heading-font text-2xl font-bold text-[#020932] md:text-3xl">
                      Drop Us a Message
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      Fill in the details below and we'll be happy to
                      hear from you.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">

                    {/* FULL NAME */}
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
                        className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* EMAIL AND PHONE */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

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
                          className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-[#020932]">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Your phone number"
                          className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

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
                        placeholder="What is your message about?"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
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
                        rows={6}
                        placeholder="Write your message here..."
                        className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#feb908] px-6 py-4 text-sm font-bold text-[#020932] transition hover:bg-[#fea008]"
                    >
                      Send Message
                      <Send size={18} />
                    </button>

                    <p className="text-center text-xs leading-6 text-gray-400">
                      Your information will be used to respond to
                      your enquiry.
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

            <h2 className="font-sub-heading-font text-2xl font-bold md:text-3xl">
              The Right Talent. The Right Opportunity.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100/70">
              Discover how Talent45 can help you take the next step
              in your career or business journey.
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

export default Contact;
