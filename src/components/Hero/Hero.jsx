/* eslint-disable no-unused-vars */
import React from 'react'
import './Hero.css'
import heroImage from '../../assets/images/hero-bg.png'
import Form from '../Form/Form'

function Hero() {
  return (
    <div>
      <section className="hero bg-cover bg-left md:bg-top bg-no-repeat h-full bg-linear-to-t from-black/80 to-transparent flex items-center px-10 xl:px-20 py-30 pb-20 md:py-44 " style={{ backgroundImage: `linear-gradient(to right, rgba(0, 0, 40, 0.85), transparent), url(${heroImage})` }}>
        <div className="hero-text pt-10 md:pt-10 ">
          <h1 className=' text-5xl md:text-6xl font-bold font-black-font text-white leading-normal'>The Right Talent.</h1>
          <h1 className=' text-5xl md:text-6xl font-bold font-black-font text-white'>The Right Opportunity.</h1>
          <p className=' text-white font-regular-font font-normal pt-5  md:text-lg'>Connecting exceptional talent with <br /> organisations shaping the future of work.</p>
          <div className="search mt-5">
            <Form />
          </div>
          <div className="buttons mt-10 flex flex-wrap gap-5">
            <a
              href="#post-vacancy"
              className="whitespace-nowrap rounded-sm bg-[#feb908] px-5 py-3 w-full md:w-fit font-semibold font-semibold-font text-black hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white"
            >
              Post a Vacancy
            </a>
            <a
              href="#post-vacancy"
              className="whitespace-nowrap rounded-sm bg-transparent border-2 border-white px-5 w-full md:w-fit py-3 font-semibold font-semibold-font text-white hover:bg-[#fea008] hover:transition-all hover:duration-500 hover:text-white"
            >
              Hire Talent
            </a>
          </div>
        </div>

      </section>
    </div>
  )
}

export default Hero