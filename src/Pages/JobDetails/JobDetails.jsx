/* eslint-disable no-unused-vars */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { apiJob } from "./ApiJob";
import {
    ArrowLeft,
    MapPin,
    CalendarDays,
} from "lucide-react";
import Navbars from "../../components/Navbar/Navbars";
import useScrollRestoration from "../../hooks/ScrollRestoration";
import Footer from "../../components/Footer/Footer";

const tabs = ["Job Description", "Requirements", "Benefits"];

function JobDetails() {
  useScrollRestoration("talent45_jobs_scroll");
    const navigate = useNavigate();

    const { id } = useParams();

    // Find the selected job using the ID in the URL
    const job = apiJob.find(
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

    // Handle invalid job IDs
    if (!job) {
        return (
            <section>
                <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
                    <h2 className="text-3xl font-bold text-slate-900 mb-3 font-sub-heading-font">
                        Job Not Found
                    </h2>
                    <p className="text-slate-600 mb-6 font-regular-font">
                        Sorry, this job listing does not exist.
                    </p>
                    <Link
                        to="/jobs"
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 font-regular-font"
                    >
                        Browse Available Jobs
                    </Link>
                </div>
            </section>
        );
    }

    const renderContent = () => {
        switch (activeTab) {
            case "Job Description":
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 font-sub-heading-font">
                                About the Company
                            </h3>
                            <p className="text-slate-600 leading-8 font-regular-font">
                                {job.about}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 font-sub-heading-font">
                                Job Description
                            </h3>
                            <p className="text-slate-600 leading-8 font-regular-font">
                                {job.description}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 font-sub-heading-font">
                                Responsibilities
                            </h3>

                            <ul className="list-disc pl-6 space-y-3 text-slate-600">
                                {job.responsibilities?.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                );

            case "Requirements":
                return (
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-5 font-sub-heading-font">
                            Job Requirements
                        </h3>

                        <ul className="list-disc pl-6 space-y-4 text-slate-600 leading-7 font-regular-font">
                            {job.requirements?.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                );

            case "Benefits":
                return (
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-5 font-sub-heading-font">
                            What We Offer
                        </h3>

                        <ul className="list-disc pl-6 space-y-4 text-slate-600 leading-7 font-regular-font">
                            {job.benefits?.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                );

            default:
                return null;
        }
    };


    return (
        <section>
            <Navbars />

            <div className="min-h-screen bg-slate-50 pt-30 pb-24 sm:py-30 md:py-30">
                <div className=" px-6 lg:max-w-8xl mx-auto xl:px-20">

                    {/* Back to Jobs */}
                    {/* <button onClick={() => navigate(-1)} className="inline-flex items-center gap-3 text-slate-700 font-semibold hover:text-blue-700 transition mb-10 font-regular-font">
                        Back to Jobs
                        </button> */}
                    <Link
                        to="/jobs"
                        className="inline-flex items-center gap-3 text-slate-700 font-semibold hover:text-blue-700 transition mb-10 font-regular-font"
                    >
                        <button className=" flex items-center" onClick={() => navigate(-1)}><ArrowLeft size={21} /> Back to Jobs </button>
                    </Link>

                    {/* Main Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">

                        {/* Left Content */}
                        <div className="min-w-0">

                            {/* Job Header */}
                            <div className="flex sm:flex-row gap-5 mb-10">

                                <div
                                    className="w-20 h-20 shrink-0 rounded-xl flex items-center justify-center text-white text-4xl font-bold font-sub-heading-font"
                                    style={{ backgroundColor: job.logoColor }}
                                >
                                    {job.logo}
                                </div>

                                <div>
                                    <h1 className="text-xl md:text-4xl font-bold text-slate-950 mb-2 font-sub-heading-font">
                                        {job.title}
                                    </h1>

                                    <p className="text-lg font-semibold text-slate-600 mb-4 font-regular-font">
                                        {job.company}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-slate-600 font-regular-font text-sm">
                                        <span className="flex items-center gap-2">
                                            <MapPin size={19} />
                                            {job.location}
                                        </span>

                                        <span>•</span>
                                        <span>{job.type}</span>

                                        <span>•</span>
                                        <span className="font-semibold">
                                            {job.salary}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="border-b border-slate-200 flex gap-6 md:gap-10 mb-8 overflow-x-auto">

                                {tabs.map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`whitespace-nowrap pb-4 font-semibold font-regular-font text-base md:text-lg transition-all border-b-4 ${activeTab === tab
                                            ? "text-blue-900 border-blue-700"
                                            : "text-slate-500 border-transparent hover:text-blue-800"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}

                            </div>

                            {/* Tab Content */}
                            <div className="pb-10">
                                {renderContent()}
                            </div>

                        </div>

                        {/* Right Sidebar */}
                        <aside className="h-fit bg-white rounded-2xl shadow-sm border sticky top-10 border-slate-100 p-6 md:p-8">

                            {/* Apply Button */}
                            <Link
                                to={`/apply/${job.id}`}
                                className="block w-full text-center bg-[#feb908] font-regular-font hover:bg-[#e9a900] text-slate-950 font-bold text-lg py-5 rounded-xl transition duration-300"
                            >
                                Apply Now
                            </Link>

                            {/* Deadline */}
                            <div className="mt-8">
                                <h3 className="font-bold text-lg text-slate-900 mb-4 font-sub-heading-font">
                                    Application Deadline
                                </h3>

                                <div className="flex items-center gap-3 text-slate-600 font-regular-font">
                                    <CalendarDays size={22} className="text-[#feb908]" />
                                    <span>{job.deadline}</span>
                                </div>
                            </div>

                            {/* Social Sharing */}
                            <div className="mt-10">
                                <h3 className="font-bold text-lg text-slate-900 mb-5 font-regular-font">
                                    Share This Job
                                </h3>

                                <div className="flex items-center gap-4">

                                    <a
                                        href={shareLinks.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Share on LinkedIn"
                                        className="w-12 h-12 bg-[#0A66C2] text-white rounded-lg flex items-center justify-center hover:opacity-80 transition"
                                    >
                                        <span className="font-bold text-xl">in</span>
                                    </a>

                                    <a
                                        href={shareLinks.x}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Share on X"
                                        className="w-12 h-12 bg-slate-950 text-white rounded-lg flex items-center justify-center hover:opacity-80 transition text-xl font-bold"
                                    >
                                        𝕏
                                    </a>

                                    <a
                                        href={shareLinks.facebook}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Share on Facebook"
                                        className="w-12 h-12 bg-[#1877F2] text-white rounded-lg flex items-center justify-center hover:opacity-80 transition"
                                    >
                                        <span className="font-bold text-2xl">f</span>
                                    </a>

                                </div>
                            </div>

                        </aside>

                    </div>
                </div>
            </div>

            <Footer />
        </section>
    );
}

export default JobDetails;
