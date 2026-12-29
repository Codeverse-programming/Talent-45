/* eslint-disable no-unused-vars */
import React from 'react'
import { useState } from "react";
import testimonialImage from '../../assets/images/testimonial.jpeg'
import testimonialImage1 from '../../assets/images/testimonial1.png'
import testimonialImage2 from '../../assets/images/testimonial2.jpeg'

const testimonials = [
    {
        quote:
            "Talent45 helped us find exceptional talent quickly and professionally. Highly recommended!",
        role: "HR Director, Leading Organisation",
        image: testimonialImage,
    },
    {
        quote:
            "The team understood our hiring needs and delivered outstanding candidates. A great recruitment experience!",
        role: "Managing Director, Growing Business",
        image: testimonialImage1,
    },
    {
        quote:
            "Professional, reliable, and efficient. Talent45 made our recruitment process much easier.",
        role: "CEO, Established Company",
        image: testimonialImage2,
    },
];


function Testimonial() {
    const [active, setActive] = useState(0);

    const nextTestimonial = () => {
        setActive((prev) => (prev + 1) % testimonials.length);
    };

    const current = testimonials[active];

    return (
        <section className="w-full py-16 md:px-5" data-aos="fade-up" data-aos-duration="1000">
            <div className="relative  mx-auto max-w-6xl rounded-2xl bg-[#F4F6FC] px-6 py-10 shadow-lg md:px-12 md:py-12">

                {/* Heading */}
                <h2 className="mb-8 text-2xl font-bold text-[#1E293B]  font-sub-heading-font">
                    What Our Clients Say
                </h2>

                {/* Content */}
                <div className="flex flex-col-reverse items-center justify-center gap-3 lg:flex-row lg:justify-between">

                    {/* Testimonial Text */}
                    <div className="w-full md:w-3/4">
                        <div className="flex items-start gap-4">
                            <span className="text-4xl font-bold leading-none text-[#FEB908]">
                                "
                            </span>

                            <p className="max-w-2xl text-base leading-7 text-[#334155] md:text-sm font-regular-font">
                                {current.quote}
                            </p>
                        </div>

                        <p className="mt-8 font-bold text-[#1E293B]  font-sub-heading-font">
                            {current.role}
                        </p>
                    </div>

                    {/* Client Image */}
                    <div className="shrink-0">
                        <div className="h-36 w-36 overflow-hidden rounded-full bg-[#DCE5F7] md:h-40 md:w-40">
                            <img
                                src={current.image}
                                alt={current.role}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Pagination Dots */}
                <div className="mt-10 flex justify-center gap-3">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActive(index)}
                            aria-label={`View testimonial ${index + 1}`}
                            className={`h-3 w-3 rounded-full transition-all ${active === index
                                    ? "bg-[#1E3A8A]"
                                    : "bg-[#A8B2C5]"
                                }`}
                        />
                    ))}
                </div>

                {/* Next Arrow */}
                <button
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl text-[#1E293B] transition hover:text-[#FEB908] md:right-6"
                >
                    &#8250;
                </button>

            </div>
        </section>
    )
}

export default Testimonial