/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { Menu, X, User2 } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";


const Navbars = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // const navLinks = [
  //   { name: "Home", href: "#home" },
  //   { name: "About", href: "#about" },
  //   { name: "Recruitment Services", href: "#recruitment" },
  //   { name: "Find Jobs", href: "#jobs" },
  //   { name: "Internship Placement", href: "#internship" },
  //   { name: "Career Services", href: "#career" },
  //   { name: "For Employers", href: "#employers" },
  //   { name: "Contact Us", href: "#contact" },
  // ];

  const navLinks = [
    {
      name: "Home",
      href: "/Talent-45",
    },
    {
      name: "Find Jobs",
      href: "/jobs",
      dropdown: [
        { name: "Browse Jobs", href: "/jobs" },
        { name: "Remote Jobs", href: "/jobs/remote" },
        { name: "Featured Jobs", href: "/jobs/featured" },
        { name: "Job Categories", href: "/jobs/categories" },
      ],
    },
    {
      name: "Career Resources",
      href: "/career",
      dropdown: [
        { name: "Career Advice", href: "/career/advice" },
        { name: "CV & Resume Tips", href: "/career/cv-tips" },
        { name: "Interview Preparation", href: "/career/interview" },
      ],
    },
    {
      name: "For Employers",
      href: "/employers",
      dropdown: [
        { name: "Post a Vacancy", href: "/post-vacancy" },
        { name: "Browse Candidates", href: "/candidates" },
        { name: "Recruitment Solutions", href: "/solutions" },
      ],
    },
    {
      name: "About Us",
      href: "/about",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];

  return (
    <header className="w-full bg-white shadow-2xl px-10 md:px-14 xl:px-0 py-4 fixed z-40">
      <div className="flex items-center justify-between xl:justify-around">

        {/* Logo */}
        <div className=" text-[#1E293B]">
          <Link to="/">
            <h2 className="text-4xl leading-5 font-bold font-black-font">
              TALENT<span className=" text-[#feb908]">45</span>
            </h2>
            <span className=" text-xs font-semibold font-semibold-font text-[#1E293B]"> Talent. Opportunity. Growth.</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex justify-center items-center gap-8 xl:gap-4">

          {/* <ul className="flex items-center justify-center xl:flex-wrap gap-4">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className={`whitespace-nowrap text-xs font-semibold  font-regular-font transition-colors hover:border-b-4 border-b-[#feb908] hover:transition-all duration-500 hover:text-blue-800 ${index === 0
                      ? "text-blue-950 border-b-4 border-b-[#feb908]"
                      : "text-black"
                    }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul> */}

          <ul className="flex items-center justify-center gap-4">
            {navLinks.map((link, index) => (
              <li key={index} className="relative group">

                <a
                  href={link.href}
                  className={`whitespace-nowrap text-xs font-semibold font-regular-font
        flex items-center gap-1 transition-colors duration-500
        hover:border-b-4 border-b-[#feb908] hover:text-blue-800
        ${index === 0
                      ? "text-blue-950 border-b-4 border-b-[#feb908]"
                      : "text-black"
                    }`}
                >
                  {link.name}

                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  )}
                </a>

                {/* Dropdown */}
                {link.dropdown && (
                  <div className="absolute left-0 top-full z-50 hidden
        min-w-56 bg-white shadow-xl rounded-md border border-slate-100
        py-3 group-hover:block">

                    {link.dropdown.map((item, i) => (
                      <Link
                        key={i}
                        to={item.href}
                        className="block px-5 py-3 font-medium font-regular-font text-sm text-slate-700 transition-all duration-300
              hover:bg-blue-50 hover:text-blue-950
              hover:border-l-4 hover:border-[#feb908]"
                      >
                        {item.name}
                      </Link>
                    ))}

                  </div>
                )}

              </li>
            ))}
          </ul>

          {/* Login and Register */}
          <div className="flex items-center md:hidden gap-5">
            <a
              href="#login"
              className="whitespace-nowrap text-sm text-black font-sub-heading-font font-semibold flex items-center gap-2"
            >
              <User2 className=" text-[#feb908]" /> Login / Register
            </a>

            <a
              href="#post-vacancy"
              className="whitespace-nowrap rounded-sm bg-[#feb908] px-5 py-3 font-semibold font-semibold-font text-black hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white"
            >
              Post a Vacancy
            </a>
          </div>

        </nav>
        {/* Login and Register */}
        <div className="hidden items-center xl:flex gap-5">
          <a
            href="#login"
            className="whitespace-nowrap text-sm text-black font-semibold-font font-semibold flex items-center gap-2"
          >
            <User2 className=" text-[#feb908]" /> Login / Register
          </a>

          <a
            href="#post-vacancy"
            className="whitespace-nowrap rounded-sm bg-[#feb908] px-5 py-3 font-semibold font-semibold-font text-black hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white"
          >
            Post a Vacancy
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-black xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="mt-5 flex flex-col gap-5 border-t border-slate-600 pt-5 xl:hidden">

          {/* <ul className="flex flex-col gap-5">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-base font-semibold  font-regular-font transition-colors hover:text-blue-800 hover:transition-all hover:duration-500 ${index === 0
                    ? "text-blue-950 font-black-font border-b-4 w-fit border-b-[#feb908]"
                    : "text-black"
                    }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul> */}

          <ul className="flex flex-col gap-5">
            {navLinks.map((link, index) => (
              <li key={index}>

                <div className="flex items-center justify-between">

                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block text-base font-semibold font-regular-font
          hover:text-blue-800 transition-colors
          ${index === 0
                        ? "text-blue-950 font-black-font border-b-4 w-fit border-b-[#feb908]"
                        : "text-black"
                      }`}
                  >
                    {link.name}
                  </a>

                  {link.dropdown && (
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === index ? null : index
                        )
                      }
                      className="p-2 text-blue-950"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${activeDropdown === index ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  )}

                </div>

                {/* Mobile Dropdown */}
                {link.dropdown && activeDropdown === index && (
                  <div className="mt-3 ml-3 flex flex-col border-l-2
        border-[#feb908] bg-slate-50">

                    {link.dropdown.map((item, i) => (
                      <a
                        key={i}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="px-5 py-3 text-sm font-medium font-regular-font text-slate-700
              hover:text-blue-950 hover:bg-blue-50
              transition-colors duration-300"
                      >
                        {item.name}
                      </a>
                    ))}

                  </div>
                )}

              </li>
            ))}
          </ul>

          <div className="flex flex-col items-start gap-5 border-t border-slate-600 pt-5">
            <a
              href="#login"
              className="text-black font-semibold-font font-semibold flex items-center gap-2"
              onClick={() => setMenuOpen(false)}
            >
              <User2 className=" text-[#feb908]" /> Login / Register
            </a>

            <a
              href="#post-vacancy"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#feb908] px-7 py-3 font-semibold font-semibold-font text-black hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white"
            >
              Post a Vacancy
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbars;
