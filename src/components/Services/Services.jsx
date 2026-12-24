/* eslint-disable no-unused-vars */
import React from 'react'
import { UserGroup, FolderUser, UserStar, ArrowRight, PersonsHoldingHands, BriefcaseBusiness} from "lucide-react";

function Services() {
    return (
        <div className=' font-regular-font'>
            <section className="job-section bg-[#020932]">
                <div className=" px-5 xl:px-20 py-10 mt-16">
                    <div className="heading flex justify-between mb-5">
                        <h1 className=' font-bold-font font-bold text-xl md:text-2xl text-white'>Our Services</h1>
                        <a href="" className=' font-semibold flex items-center text-white text-sm md:text-lg'>Explore All Services <ArrowRight size={16} /></a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-5">
                        <div className="job-offers bg-blue-100 p-5 h-fit rounded-lg shadow-md">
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
                        </div>
                        <div className="bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="bg-[#feb908] p-3 w-fit rounded-md">
                                <FolderUser size={48}/>
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Executive Search</h1>
                                        <p className='text-sm pt-3'>Senior management recruitment</p>
                                    </div>
                                </div>
                            </div>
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
                        </div>
                        <div className="job-offers bg-white p-5 rounded-lg shadow-md h-fit">
                             <div className="bg-[#feb908] p-3 w-fit rounded-md">
                                <PersonsHoldingHands size={48}/>
                            </div>
                            <div className="mt-3">
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Internship Placement</h1>
                                        <p className='text-sm pt-3'>Connecting interns with partner organisations</p>
                                    </div>
                                </div>
                            </div>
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
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Services