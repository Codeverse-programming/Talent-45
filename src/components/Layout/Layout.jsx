/* eslint-disable no-unused-vars */
import React from 'react'
import jobLogo from '../../assets/images/job-logo.png'
import jobLogo1 from '../../assets/images/job-logo1.png'
import jobLogo2 from '../../assets/images/job-logo2.png'
import jobLogo3 from '../../assets/images/job-logo3.png'
import { LineHeight, MapPinCheck } from 'lucide-react'
import { Search, MapPin, Calendar, ArrowRight, UserRoundClockIcon }
  from "lucide-react";
import { Link } from "react-router-dom";
import { jobsData } from './JobsData'
import JobDetails from '../../Pages/JobDetails/JobDetails'

function Layout() {
  return (
    <div>
      <section className="filter">
        <div className='px-5 xl:px-20 my-10'>
          <div className="grid grid-cols-12 gap-3">
            <div className="job-type bg-white shadow-2xl col-span-12 md:col-span-3 w-full p-5 h-fit md:sticky md:top-24">
              <h1 className=' font-sub-heading-font text-2xl md:text-3xl pb-4'>Filter Jobs</h1>
              <div className="type">
                <h3 className=' font-sub-heading-font pb-3'>Job Type</h3>
                <form action="">
                  <div className="input flex items-center gap-3 pb-2">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Full-time</p>
                  </div>
                  <div className="input flex items-center gap-3 pb-2">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Part-time</p>
                  </div>
                  <div className="input flex items-center gap-3 pb-2">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Contract</p>
                  </div>
                  <div className="input flex items-center gap-3 pb-2">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Remote</p>
                  </div>
                </form>
              </div>
              <div className="type">
                <h3 className=' font-sub-heading-font pb-3'>Experience Level</h3>
                <form action="">
                  <div className="input flex items-center gap-3 pb-3">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Entry Level</p>
                  </div>
                  <div className="input flex items-center gap-3 pb-3">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Mid Level</p>
                  </div>
                  <div className="input flex items-center gap-3 pb-3">
                    <input type="checkbox" name="" id="" />
                    <p className=' text-sm font-regular-font'>Senior Level</p>
                  </div>
                </form>
              </div>
              <div className="type">
                <h3 className=' font-sub-heading-font pb-3'>Location</h3>
                <form action="">
                  <div className="input">
                    <select name="" id="" className=' bg-white p-1 w-full border-2 border-gray-300 font-regular-font'>
                      <option value="" className=' font-regular-font'>All Locations</option>
                    </select>
                  </div>
                  <div className="button text-center mt-3">
                    <button className="apply-btn w-full bg-[#feb908] rounded-md p-3 text-black font-semibold hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white cursor-pointer font-regular-font">Apply Now</button>
                  </div>
                </form>
              </div>
            </div>
            <div className="jobs col-span-12 md:col-span-9 w-full md:p-5">
              <div className="heading flex items-center mt-5 justify-between mb-5">
                <h3 className=' font-sub-heading-font text-sm md:text-xl mt-5'>Showing 1-6 of 120 jobs</h3>
                <select name="" id="" className=' bg-white p-1 text-sm md:text-sm w-fit border-2 border-gray-300 rounded-lg focus:border-2 focus:border-gray-300 outline-0 font-regular-font'>
                  <option value="" className=' font-regular-font'>Most Recent</option>
                </select>
              </div>
              <div className="jobs">
                {jobsData.map((job) => (
                  <div key={job.id} className="flex flex-wrap md:flex-nowrap items-center justify-between p-5 bg-white rounded-xl shadow-sm mb-4">

                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 flex items-center justify-center text-white text-xl font-bold rounded-lg font-sub-heading-font"
                        style={{ backgroundColor: job.logoColor }}
                      >
                        {job.logo}
                      </div>

                      <div>
                        <h3 className="font-bold text-lg font-sub-heading-font">{job.title}</h3>

                        <p className="text-gray-500 text-sm font-regular-font">
                          {job.company} • {job.location}
                        </p>

                        <div className="flex gap-2 mt-2">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-regular-font">
                            {job.type}
                          </span>

                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-regular-font">
                            {job.experience}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 mt-5 md:mt-0">
                      <span className="text-gray-500 text-sm font-regular-font flex gap-3 items-center"> <Calendar /> {job.date}</span>

                      <Link to={`/jobs/${job.id}`}>
                      <button className="bg-blue-950 text-white px-5 py-3 rounded-lg cursor-pointer">
                        View Job
                      </button>
                      </Link>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Layout