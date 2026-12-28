/* eslint-disable no-unused-vars */
import React from 'react'
import Navbars from '../../components/Navbar/Navbars'
import Hero from '../../components/Hero/Hero'
import Job from '../../components/Job/Job'
import Services from '../../components/Services/Services'
import hireImage from '../../assets/images/skyscraper.jpg'
import { Search, MapPin, Calendar, ArrowRight, UserRoundClockIcon, Handshake, CheckCheck, Check, Mail, BoxesLinkedIcon } from "lucide-react";
import { useLayoutEffect } from "react";
import Testimonial from '../../components/Testimonial/Testimonial'
import careerImage from "../../assets/images/career.png"
import { FaLinkedin } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Footer from '../../components/Footer/Footer'

function Home() {
  useLayoutEffect(() => {
  // Get the previously saved scroll position
  const savedPosition = sessionStorage.getItem(
    "talent45_home_scroll"
  );

  // Restore the previous position
  if (savedPosition !== null) {
    requestAnimationFrame(() => {
      window.scrollTo({
        top: Number(savedPosition),
        behavior: "instant",
      });
    });
  }

  // Save the current scroll position
  const saveScrollPosition = () => {
    sessionStorage.setItem(
      "talent45_home_scroll",
      window.scrollY.toString()
    );
  };

  window.addEventListener("scroll", saveScrollPosition, {
    passive: true,
  });

  window.addEventListener("pagehide", saveScrollPosition);

  return () => {
    saveScrollPosition();

    window.removeEventListener(
      "scroll",
      saveScrollPosition
    );

    window.removeEventListener(
      "pagehide",
      saveScrollPosition
    );
  };
}, []);
  return (
    <div>
      <Navbars />
      <Hero />
      <Job />
      <Services />

      <section className="hire hero bg-cover bg-left md:bg-top bg-no-repeat h-fit bg-linear-to-t from-black/80 to-transparent px-5 xl:px-20 py-10 " style={{ backgroundImage: `linear-gradient(to right, rgba(0, 0, 40, 0.85), transparent), url(${hireImage})` }}>
        <div className="hire-text flex flex-wrap md:flex-nowrap items-center justify-between">
          <div className="text">
            <h1 className='text-2xl md:text-3xl font-bold font-sub-heading-font text-white '>Hire Exceptional Talent</h1>
            <p className=' text-white font-regular-font font-normal text-sm pt-3  md:text-lg'>Partner with Talent45 to build a high-performing team.</p>
          </div>
          <div className="buton mt-5 md:mt-5">
            <a href="#post-vacancy" className="whitespace-nowrap rounded-sm bg-[#feb908] px-5 py-3 font-semibold font-semibold-font text-black hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white flex items-center">
              Partner with Us <ArrowRight size={20} className=' font-bold' />
            </a>
          </div>
        </div>
      </section>

      <section className="talent bg-blue-100">
        <div className='px-5 xl:px-20 py-10'>
          <div className="heading flex justify-between mb-5">
            <h1 className=' font-bold-font font-bold text-lg md:text-2xl'>How Talent Works</h1>
            <a href="" className=' text-blue-800 font-semibold font-semibold-font flex items-center text-sm md:text-lg'>Learn More<ArrowRight size={16} /></a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7  justify-center mt-8">
            <div className="flex flex-col items-center text-center">
              <div className="">
                <Search size={70} className='text-white bg-blue-800 shadow-xl rounded-full p-3' />
              </div>
              <h3 className=' font-sub-heading-font font-bold text-lg pt-3'>Discover <br className=' hidden lg:block' /> Opportunities</h3>
              <p className=' font-regular-font text-sm pt-4 leading-loose'>Explore exciting career opportunities that match your skills, experience, and career goals.</p>
            </div>
            <div className="w-99 h-1 bg-blue-600 hidden lg:block"></div>
            {/* <ArrowRight size={48} /> */}
            <div className="flex flex-col items-center text-center mt-16 md:mt-0">
              <div className="">
                <h2 className='text-white bg-blue-800 rounded-full p-3 w-18 h-18 text-5xl font-sub-heading-font'>2</h2>
              </div>
              <h3 className=' font-sub-heading-font font-bold text-lg pt-3'>Submit Your <br className=' hidden lg:block' /> Application</h3>
              <p className=' font-regular-font text-sm pt-4 leading-loose'>Apply for your preferred roles and showcase your qualifications with a simple, seamless application process.</p>
            </div>
            <div className="w-99 h-1 bg-blue-600 hidden lg:block"></div>
            {/* <ArrowRight size={48} /> */}
            <div className="flex flex-col items-center text-center mt-16 lg:mt-0">
              <div className="">
                <h2 className='text-white bg-blue-800 rounded-full p-3 w-18 h-18 text-5xl font-sub-heading-font'>3</h2>
              </div>
              <h3 className=' font-sub-heading-font font-bold text-lg pt-3'>Get Screened <br className=' hidden lg:block' /> and Assessed</h3>
              <p className=' font-regular-font text-sm pt-4 leading-loose'>Showcase your strengths through our screening and assessment process to find the right fit.</p>
            </div>
            <div className="w-68 h-1 bg-blue-600 hidden lg:block"></div>
            {/* <ArrowRight size={48} /> */}
            <div className="flex flex-col items-center text-center mt-16 lg:mt-0">
              <div className="">
                <Handshake size={70} className='text-white bg-blue-800 rounded-full p-3' />
              </div>
              <h3 className=' font-sub-heading-font font-bold text-lg pt-3'>Connect with <br className=' hidden lg:block' /> Employers</h3>
              <p className=' font-regular-font text-sm pt-4 leading-loose'>Get connected with employers, unlock new opportunities, and take the next step in your career.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial">
        <div className='px-5 xl:px-20 mt-5 pb-5'>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-center">
            <div className="career grid grid-cols-12 bg-orange-200 h-fit px-5 pt-5 rounded-2xl">
              <div className="text col-span-12 md:col-span-6 h-fit">
                <h1 className=' font-sub-heading-font text-2xl xl:text-3xl'>Career Development</h1>
                <p className=' font-regular-font text-xs xl:text-sm py-3'>Grow your skills and advance your career with our career development services.</p>
                <div className="list">
                  <p className=' flex items-center gap-2 font-regular-font pb-3 text-sm'><Check className=' bg-[#fea008] p-2 rounded-full' size={32} /> CV and LinkedIn profile revamp</p>
                  <p className=' flex items-center gap-2 font-regular-font pb-3 text-sm'><Check className=' bg-[#fea008] p-2 rounded-full' size={32} /> Job readiness coaching</p>
                  <p className=' flex items-center gap-2 font-regular-font pb-3 text-sm'><Check className=' bg-[#fea008] p-2 rounded-full' size={32} /> Interview Preparation</p>
                  <p className=' flex items-center gap-2 font-regular-font pb-3 text-sm'><Check className=' bg-[#fea008] p-2 rounded-full' size={32} /> Internship opportunities</p>
                  <p className=' flex items-center gap-2 font-regular-font pb-3 text-sm'><Check className=' bg-[#fea008] p-2 rounded-full' size={32} /> Professional development</p>
                  <div className="button">
                    <a href="">
                      <button className='bg-[#020932] w-fit px-3 py-2 text-white font-regular-font flex items-center rounded-lg'>Get Started <ArrowRight size={16} /></button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="image col-span-6 h-fit">
                <img src={careerImage} alt="" className='w-fit' />
              </div>
            </div>
            <Testimonial />
          </div>
        </div>
      </section>

      <section className="subscribe bg-blue-300">
        <div className='px-5 xl:px-20 py-8 mt-5'>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center justify-center h-fit rounded-2xl">
            <div className="text col-span-12 md:col-span-4 h-fit flex items-center gap-3">
              <Mail className='text-[#fea008]' size={48} />
              <div className="sub-text">
                <h1 className=' font-sub-heading-font text-xl md:text-2xl text-black'>Subscribe to Job Alerts</h1>
                <p className='text-black text-xs md:text-sm pt-3 font-regular-font'>Get the talent job opportunites delivered to your inbox.</p>
              </div>
            </div>
            <div className="form-mail col-span-12 md:col-span-5">
              <form action="" className='flex items-center'>
                <input type="email" name="email-address" id="email-address" placeholder='Enter your email address' className=' bg-white border-2 border-gray-300 p-3 rounded-tl-lg rounded-bl-lg w-full focus:border-0 outline-0 placeholder:font-regular-font' />

                <div className="button">
                  <a href="">
                    <button className='bg-[#fea008] w-fit p-3 text-black font-sub-heading-font border-2 border-[#fea008] flex items-center rounded-tr-lg rounded-br-lg'>Subscribe</button>
                  </a>
                </div>
              </form>
            </div>
            <div className='col-span-12 md:col-span-3'>
              <div className="heading">
                <h2 className=' text-black font-sub-heading-font pb-3'>Follow Us</h2>
                <div className="icons text-black flex items-center gap-5">
                  <FaLinkedin size={25} />
                  <FaXTwitter size={25} />
                  <FaFacebook size={25} />
                  <FaInstagram size={25} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Home