/* eslint-disable no-unused-vars */
import { CopyrightIcon, Mail, MapIcon, MapPin } from 'lucide-react'
import React from 'react'
import { BsTelephone } from 'react-icons/bs'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="footer bg-[#020932]">
            <div className='px-10 md:px-24 py-8'>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4">
                    {/* Logo */}
                    <div className=" text-white">
                        <h2 className="text-4xl leading-5 font-bold font-black-font">
                            TALENT<span className=" text-[#feb908]">45</span>
                        </h2>
                        <span className=" text-xs font-semibold font-semibold-font text-white"> Talent. Opportunity. Growth.</span>
                    </div>
                    <div className="links text-white">
                        <h3 className=' font-sub-heading-font text-xl pb-3'>Quick Links</h3>
                        <ul>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">Home</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">About</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">Find Jobs</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">Career Services</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="links my-5 lg:mt-0 text-white">
                        <h3 className=' font-sub-heading-font text-xl pb-3'>Supports</h3>
                        <ul>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">FAQs</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">Contact Us</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">Terms and Conditions</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="">Privacy Policy</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="links mt-5 lg:mt-0 text-white">
                        <h3 className=' font-sub-heading-font text-xl pb-3'>Get in Touch</h3>
                        <ul>
                            <li className=' font-regular-font pb-1'>
                                <Link to="" className=' flex items-center gap-3'> <Mail /> info@talent45.com</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="" className=' flex items-center gap-3'> <BsTelephone /> +234 800 123 4567</Link>
                            </li>
                            <li className=' font-regular-font pb-1'>
                                <Link to="" className=' flex items-center gap-3'><MapPin /> Lagos, Nigeria</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <hr className=' bg-white text-white'/>
                <div className="copy">
                    <p className=' font-regular-font pt-3 text-white'>© {new Date().getFullYear()} Talent45. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer