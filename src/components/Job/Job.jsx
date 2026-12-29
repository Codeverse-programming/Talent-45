/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import jobLogo from '../../assets/images/job-logo.png'
import jobLogo1 from '../../assets/images/job-logo1.png'
import jobLogo2 from '../../assets/images/job-logo2.png'
import jobLogo3 from '../../assets/images/job-logo3.png'
import { LineHeight, MapPinCheck } from 'lucide-react'
import { Search, MapPin, Calendar, ArrowRight, UserRoundClockIcon } from "lucide-react";
import '../Job/Job.css'
import { useParams } from "react-router-dom";
import { JobsApi } from './JobsApi'
import { Link } from "react-router-dom";
import { jobsData } from '../Layout/JobsData'



function Job() {
    const { id } = useParams();

    // Find the selected job using the ID in the URL
    const job = JobsApi.find(
        (item) => item.id === Number(id)
    );

    const [activeTab, setActiveTab] = useState("Job Description");

    // Social sharing links
    const shareUrl = window.location.href;

    const shareLinks = {
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(job?.title || "Job Opportunity")}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    };
    return (
        <div className=' font-regular-font'>
            <section className="job-section">
                <div className=" px-5 xl:px-20 mt-10">
                    <div className="heading flex items-center justify-between mb-5">
                        <h1 className=' font-bold-font font-bold text-sm sm:text-lg md:text-2xl'>Featured Job <br className=' sm:hidden' /> Opportunities</h1>
                        <Link to="/jobs" className="whitespace-nowrap text-xs md:text-sm rounded-sm bg-[#020932] px-5 py-3 font-semibold font-semibold-font text-white hover:bg-blue-700 hover:transition-all hover:duration-500 hover:text-white">
                            <button className='flex items-center'>View All Jobs<ArrowRight size={16} /></button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

                        {JobsApi.slice(0, 4).map((job, index) => (
                            <div
                                key={job.id}
                                className="job-offers bg-white p-5 h-fit rounded-lg shadow-md relative"
                                data-aos="fade-down"
                                data-aos-duration="1000"
                            >

                                {/* Featured / Urgent Labels */}
                                {index === 0 && (
                                    <div className="featured bg-blue-600 w-fit h-fit absolute top-0 left-0 rounded-tl-xl rounded-br-xl">
                                        <p className="text-white p-2 text-sm">Featured</p>
                                    </div>
                                )}

                                {index === 1 && (
                                    <div className="featured bg-[#fea008] w-fit h-fit absolute top-0 left-0 rounded-tl-xl rounded-br-xl">
                                        <p className="text-white p-2 text-sm">Urgent</p>
                                    </div>
                                )}

                                <div className="flex mt-8 gap-5">

                                    {/* Job Logo */}
                                    <div className="image">
                                        <img
                                            src={job.logo}
                                            alt={`${job.company} Logo`}
                                            className="w-16 h-16 rounded-lg object-contain"
                                        />
                                    </div>

                                    {/* Job Information */}
                                    <div className="job-heading items-center min-w-0">

                                        <div className="job-title">
                                            <h1 className="font-bold text-lg font-sub-heading-font">
                                                {job.title}
                                            </h1>

                                            <p className="text-lg font-semibold font-sub-heading-font">
                                                {job.company}
                                            </p>
                                        </div>

                                        <div className="job-text mt-4">
                                            <p className="flex items-center gap-2 text-sm pb-3">
                                                <MapPin size={16} />
                                                {job.location}
                                            </p>

                                            <p className="flex items-center gap-2 text-sm pb-3">
                                                <UserRoundClockIcon size={16} />
                                                {job.type} | {job.salary}
                                            </p>

                                            <p className="flex items-center gap-2 text-sm">
                                                <Calendar size={16} />
                                                {job.experience || "Experience not specified"}
                                            </p>
                                        </div>

                                        <div className="deadline mt-4">
                                            <p className="text-sm">
                                                Deadline: {job.deadline}
                                            </p>
                                        </div>

                                    </div>
                                </div>

                                {/* Apply Button */}
                                {/* Apply Button */}
                                <div className="button text-center mt-3">
                                    <Link
                                        to={`/jobs/${jobsData[index]?.id}`}
                                        className="block"
                                    >
                                        <button className="apply-btn w-full bg-[#feb908] rounded-md p-3 text-black font-semibold hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white cursor-pointer">
                                            View Job
                                        </button>
                                    </Link>
                                </div>

                            </div>
                        ))}

                    </div>

                    {/* <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                        <div className="job-offers bg-white p-5 h-fit rounded-lg shadow-md relative" data-aos="fade-down" data-aos-duration="1000">
                            <div className="featured bg-blue-600 w-fit h-fit absolute top-0 left-0 rounded-tl-xl rounded-br-xl">
                                <p className='text-white p-2 text-sm '>Featured</p>
                            </div>
                            <div className="flex mt-8 gap-5">
                                <div className="image">
                                    <img src={jobLogo} alt="Job Logo" className=' w-16' />
                                </div>
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Frontend Developer</h1>
                                        <p className='text-lg font-semibold font-sub-heading-font'>TechPlus Ltd</p>
                                    </div>
                                    <div className="job-text mt-4">
                                        <p className='flex items-center gap-2 text-sm pb-3'><MapPin size={16} /> Lagos, Nigeria</p>
                                        <p className='flex items-center gap-2 text-sm pb-3'><UserRoundClockIcon size={16} /> Full-time | $40k - $60k</p>
                                        <p className='flex items-center gap-2 text-sm'><Calendar size={16} />2 - 4 years</p>
                                    </div>
                                    <div className="deadline mt-4">
                                        <p className='text-sm'>Deadline: Dec 15, 2025</p>
                                        <p className='text-sm'>Posted: Nov 25, 2025</p>
                                    </div>
                                </div>
                            </div>
                            <div className="button text-center mt-3">
                                <Link to={`/apply/${job.id}`}>
                                    <button className="apply-btn w-full bg-[#feb908] rounded-md p-3 text-black font-semibold hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white cursor-pointer">Apply Now</button>
                                </Link>
                            </div>
                        </div>
                        <div className="bg-white p-5 rounded-lg shadow-md h-fit relative">
                            <div className="featured bg-[#fea008] w-fit h-fit absolute top-0 left-0 rounded-tl-xl rounded-br-xl">
                                <p className='text-white p-2 text-sm '>Urgent</p>
                            </div>
                            <div className="flex mt-8 gap-5">
                                <div className="image">
                                    <img src={jobLogo1} alt="Job Logo" className=' w-16' />
                                </div>
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Product Manager</h1>
                                        <p className='text-lg font-semibold font-sub-heading-font'>Innovate Africa</p>
                                    </div>
                                    <div className="job-text mt-4 leading-loose">
                                        <p className='flex items-center gap-2 text-sm pb-3'><MapPin size={16} /> Abuja, Nigeria</p>
                                        <p className='flex items-center gap-2 text-sm pb-3'><UserRoundClockIcon size={16} /> Full-time | $70k - $80k</p>
                                        <p className='flex items-center gap-2 text-sm'><Calendar size={16} />5+ years</p>
                                    </div>
                                    <div className="deadline mt-4">
                                        <p className='text-sm'>Deadline: Dec 10, 2025</p>
                                        <p className='text-sm'>Posted: Nov 26, 2025</p>
                                    </div>
                                </div>
                            </div>
                            <div className="button text-center mt-3">
                                <a href="">
                                    <button className="apply-btn w-full bg-[#feb908] rounded-md p-3 text-black font-semibold hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white cursor-pointer">Apply Now</button>
                                </a>
                            </div>
                        </div>
                        <div className="job-offers bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="flex mt-8 gap-5">
                                <div className="image">
                                    <img src={jobLogo2} alt="Job Logo" className=' w-16' />
                                </div>
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Data Analyst</h1>
                                        <p className='text-lg font-semibold font-sub-heading-font'>DataCore Ltd</p>
                                    </div>
                                    <div className="job-text mt-4">
                                        <p className='flex items-center gap-2 text-sm pb-3 '><MapPin size={16} /> Lagos, Nigeria</p>
                                        <p className='flex items-center gap-2 text-sm pb-3 '><UserRoundClockIcon size={16} /> Contract | $35k - $50k</p>
                                        <p className='flex items-center gap-2 text-sm '><Calendar size={16} />1 - 3 years</p>
                                    </div>
                                    <div className="deadline mt-4">
                                        <p className='text-sm '>Deadline: Dec 10, 2025</p>
                                        <p className='text-sm '>Posted: Nov 22, 2025</p>
                                    </div>
                                </div>
                            </div>
                            <div className="button text-center mt-3">
                                <a href="">
                                    <button className="apply-btn w-full bg-[#feb908] rounded-md p-3 text-black font-semibold hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white cursor-pointer">Apply Now</button>
                                </a>
                            </div>
                        </div>
                        <div className="job-offers bg-white p-5 rounded-lg shadow-md h-fit">
                            <div className="flex mt-8 gap-5">
                                <div className="image">
                                    <img src={jobLogo3} alt="Job Logo" className=' w-16' />
                                </div>
                                <div className="job-heading items-center">
                                    <div className="job-title">
                                        <h1 className=' font-bold text-lg font-sub-heading-font'>Marketing Specialist</h1>
                                        <p className='text-lg font-semibold font-sub-heading-font'>BrandX Media</p>
                                    </div>
                                    <div className="job-text mt-4 leading-loose">
                                        <p className='flex items-center gap-2 text-sm pb-3'><MapPin size={16} /> Lagos, Nigeria</p>
                                        <p className='flex items-center gap-2 text-sm pb-3'><UserRoundClockIcon size={16} /> Part-time | $25k - $40k</p>
                                        <p className='flex items-center gap-2 text-sm font-sub-heading-font'><Calendar size={16} />2 - 4 years</p>
                                    </div>
                                    <div className="deadline mt-4">
                                        <p className='text-sm'>Deadline: Dec 15, 2025</p>
                                        <p className='text-sm'>Posted: Nov 25, 2025</p>
                                    </div>
                                </div>
                            </div>
                            <div className="button text-center mt-3">
                                <a href="">
                                    <button className="apply-btn w-full bg-[#feb908] rounded-md p-3 text-black font-semibold hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white cursor-pointer">Apply Now</button>
                                </a>
                            </div>
                        </div>
                    </div> */}
                </div>
            </section>
        </div>
    )
}

export default Job