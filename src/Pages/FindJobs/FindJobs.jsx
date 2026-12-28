/* eslint-disable no-unused-vars */
import React from 'react'
import Navbars from '../../components/Navbar/Navbars'
import findImage from '../../assets/images/findjob.png'
import { useLayoutEffect } from "react";
import { Search, MapPin, Calendar, ArrowRight, UserRoundClockIcon, Handshake, CheckCheck, Check, Mail, BoxesLinkedIcon } from "lucide-react";
import Layout from '../../components/Layout/Layout';
import Footer from '../../components/Footer/Footer';


function FindJobs() {
  useLayoutEffect(() => {
    // Restore the previous scroll position
    const savedPosition = sessionStorage.getItem(
      "talent45_jobs_scroll"
    );

    if (savedPosition !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, Number(savedPosition));
      });
    }

    // Save the current scroll position
    const saveScrollPosition = () => {
      sessionStorage.setItem(
        "talent45_jobs_scroll",
        window.scrollY.toString()
      );
    };

    window.addEventListener("scroll", saveScrollPosition, {
      passive: true,
    });

    return () => {
      saveScrollPosition();

      window.removeEventListener(
        "scroll",
        saveScrollPosition
      );
    };
  }, []);
  return (
    <div>
      <Navbars />
      <section className="hire hero bg-cover bg-left md:bg-top bg-no-repeat h-fit bg-linear-to-t from-black/80 to-transparent px-5 xl:px-20 py-14 md:py-30" style={{ backgroundImage: `linear-gradient(to right, rgba(0, 0, 40, 0.85), transparent), url(${findImage})` }}>
        <div className="hire-text mt-20">
          <div className="text">
            <h1 className='text-2xl md:text-5xl font-bold font-sub-heading-font text-white '>Find Jobs</h1>
            <p className=' text-white font-regular-font font-normal text-sm pt-3 md:text-lg'>Discover opportunities that match your skills and goals</p>
          </div>
        </div>
      </section>

      <Layout />
      <Footer />
    </div>
  )
}

export default FindJobs