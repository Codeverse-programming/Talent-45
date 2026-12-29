/* eslint-disable no-unused-vars */
import React from 'react'
import { UserGroup, FolderUser, UserStar, ArrowRight, PersonsHoldingHands, BriefcaseBusiness } from "lucide-react";
import { Link } from 'react-router-dom';

function Services() {
    return (
        <div className=' font-regular-font'>
            <section className="job-section bg-[#020932]">
                <div className=" px-5 xl:px-20 py-10 mt-16">
                    <div className="heading flex items-center justify-between mb-5" data-aos="fade-up" data-aos-duration="1000">
                        <h1 className=' font-bold-font font-bold text-sm sm:text-xl md:text-2xl text-white'>Our Services</h1>
                        <Link to="/services" className="whitespace-nowrap rounded-sm bg-[#feb908] px-5 py-3 font-semibold font-semibold-font text-black text-xs md:text-sm hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white">
                            <button className='flex items-center'>Explore All Services <ArrowRight size={16} /></button>
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-5" data-aos="zoom-in" data-aos-duration="1000">
                        <div className="job-offers bg-white p-5 h-fit rounded-lg shadow-md">
                            <div className=" bg-[#feb908] p-3 w-fit rounded-md">
                                <UserGroup size={48} />
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg text-[#020932] font-sub-heading-font'>Standard Plus Recruitment</h1>
                                        <p className='text-sm pt-3'>Entry to mid-level talent acquisition</p>
                                    </div>
                                </div>
                            </div>
                             <Link
                                to="/services"
                                className="mt-6 flex items-center justify-between rounded-lg bg-[#020932] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                            >
                                See More
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="bg-[#feb908] p-3 w-fit rounded-md">
                                <FolderUser size={48} />
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Executive Search</h1>
                                        <p className='text-sm pt-3'>Senior management recruitment</p>
                                    </div>
                                </div>
                            </div>
                            <Link
                                to="/services"
                                className="mt-6 flex items-center justify-between rounded-lg bg-[#020932] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                            >
                                See More
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="job-offers bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="bg-[#feb908] p-3 w-fit rounded-md">
                                <UserStar size={48} />
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>VIP Recruitment</h1>
                                        <p className='text-sm pt-3'>CEO, C-suite and board-level recruitment</p>
                                    </div>
                                </div>
                            </div>
                            <Link
                                to="/services"
                                className="mt-6 flex items-center justify-between rounded-lg bg-[#020932] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                            >
                                See More
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="job-offers bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="bg-[#feb908] p-3 w-fit rounded-md">
                                <PersonsHoldingHands size={48} />
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Internship Placement</h1>
                                        <p className='text-sm pt-3'>Connecting interns with partner organisations</p>
                                    </div>
                                </div>
                            </div>
                            <Link
                                to="/internship-services"
                                className="mt-6 flex items-center justify-between rounded-lg bg-[#020932] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                            >
                                See More
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                        <div className="job-offers bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="bg-[#feb908] p-3 w-fit rounded-md">
                                <BriefcaseBusiness size={48} />
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Career Readiness</h1>
                                        <p className='text-sm pt-3'>CV revamp, profile optimisation</p>
                                    </div>
                                </div>
                            </div>
                             <Link
                                to="/internship-services"
                                className="mt-6 flex items-center justify-between rounded-lg bg-[#020932] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#feb908] hover:text-[#020932]"
                            >
                                See More
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Services