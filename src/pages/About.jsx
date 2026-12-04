import React, { useRef, useState, useEffect } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import about_us from '../assets/about-us-banner-1.jpg'
import about from '../assets/About_us.webp'
import vision from '../assets/vision.webp'
import mission from '../assets/mission.webp'

import { ChevronLeft, ChevronRight } from 'lucide-react';
import review1 from '../assets/reviw_img.png'
import review from '../assets/review.webp'



const About = () => {
  const visionRef = useRef(null);
    const missionRef = useRef(null);
  useEffect(() => {
    
    const ctx = gsap.context(() => {

      // Multiple section animations
      ScrollTrigger.batch(".sectionRef", {
        start: "top 90%",
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            {
              y: 100,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.5,
              stagger: 0.2,
              ease: "power3.out",
              overwrite: true,
            }
          );
        },
      });

          gsap.fromTo(
        ".section1",
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration:2,
          stagger: 0.3,
          ease: "power2.out",
        }
      );
      gsap.fromTo(
        visionRef.current,
        { x: -200, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: visionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        missionRef.current,
        { x: 200, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

    });

    return () => ctx.revert();
  }, []);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };
  return (
    <>
      <section className="relative w-full min-h-[350px] md:min-h-[400px] flex items-center overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 ">
          <div className='lg:w-[50%]'></div>
          <div className=' float-end lg:w-[50%] h-80'>
            <img
              src={about_us}
              alt="About PRIMIZA"
              className="w-full md:h-full object-cover object-center" />
          </div>

          {/* White to transparent gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
        </div>

        {/* About Us Content */}
        <div className="relative z-10 mx-6 md:mx-12 lg:mx-6">
          <div className="bg-white rounded-3xl shadow-[0px_2px_12px_rgba(0,0,0,0.50)] 
                    h-45 w-70 lg:h-55 lg:w-100 max-w-[410px] p-8 md:p-12">

            <h1 className="text-4xl md:text-5xl font-bold section1">
              About us
            </h1>

            <p className="mt-5 text-lg">
              <span className="text-red-600">Home</span> - About us
            </p>

          </div>
        </div>

      </section>

      <section>
        <div className='md:grid md:grid-cols-2 h-fit '>
          <div>
            <div className='lg:text-[43px] md:text-[35px] text-[33px] font-bold mx-3 lg:mx-10 md:leading-[40px] lg:leading-[50px] sectionRef'>Innovating Storage. Elevating Homes.</div>
            <div className='mt-5 mx-3 lg:mx-10 text-[18px] text-justify text-gray-600'>PRIMIZA was created to deliver smart, reliable, and beautifully designed storage and kitchen solutions for modern homes. We believe everyday essentials should look good and make life easier. With a focus on quality, durability, and thoughtful design, every product brings order, convenience, and style to your living spaces.</div>
            <div className='mt-5 mx-3 lg:mx-10 text-[18px] text-justify text-gray-600'>From versatile kitchenware to innovative storage options, our range is inspired by real household needs and crafted to simplify your daily routines. At PRIMIZA, we value the importance of a well-organized home and create solutions that help you live better every day.</div>
          </div>
          <div className=' lg:h-105 lg:mx-4 my-0 mx-3'>
            <img src={about} alt="" className='h-full w-full object-cover rounded-3xl object-[center_93%]  ' />
          </div>
        </div>
      </section>

      <section className='mt-20'>
        <div className='text-center text-lg md:text-xl font-bold '>VISION & MISSION</div>
        <div className='text-center text-[36px] lg:text-[44px] font-bold sectionRef'>Our Purpose. Our Promise. </div>
        <div className='text-center text-gray-500 text-lg '>Built with trust, crafted with care, and inspired by real homes like yours.</div>
        <div className=' md:grid md:grid-cols-2 md:mx-10 mx-5 mt-10 md:gap-10 flex flex-col gap-10'>

          <div ref={visionRef} className='lg:w-150 lg:h-60 md:h-75 md:w-80 w-70 h-80 shadow-2xl rounded-3xl p-5 flex flex-col justify-between'>
            <div><img src={vision} alt="" className='lg:h-full md:h-10 h-7' /></div>
            <div className='font-bold text-2xl'>Our Vision</div>
            <div className='font-semibold text-gray-500 text-md text-justify'>To establish PRIMIZA as India’s most reliable and innovative brand for kitchenware and home-storage solutions—offering thoughtfully designed products that simplify living and elevate modern homes.</div>
          </div>

          <div ref={missionRef} className='lg:w-150 lg:h-60 md:h-75 md:w-80 w-70 h-80 shadow-2xl rounded-3xl p-5 flex flex-col justify-between'>
            <div><img src={mission} alt="" className='lg:h-full md:h-10 h-7' /></div>
            <div className='font-bold text-2xl'>Our Mission</div>
            <div className='font-semibold text-gray-500 text-md text-justify'>To create durable, practical, and beautifully designed kitchen and storage essentials that bring comfort, convenience, and organization to every household—making everyday living effortless.</div>
          </div>
        </div>
      </section>

      <section className='mt-20 ms-3'>
        <div className='grid grid-cols-1 md:grid md:grid-cols-2 lg:m-10 lg:gap-10 md:m-3 md:gap-5 gap-5'>
          <div className='md:order-1 order-2'>
            <img src={review} alt="" className='rounded-3xl md:h-full w-full object-cover' />
          </div>
          <div className='flex flex-col justify-center md:order-2 order-1'>
            {/* <div className=' text-2xl font-medium '>Testimonials</div> */}
            <div className='text-[40px] md:text-[44px] font-bold md:leading-[50px]'>What our customers say</div>
            {/* <div className=' text-gray-700 font-bold text-lg leading-[20px] md:mt-4'>Real feedback from happy customers who trust our storage and kitchen solutions.</div> */}
            <div className='text-gray-600 text-[17px] mt-7'>At PRIMIZA, we're committed to providing reliable, well-designed products that evaluate everyday living. Here's what our happy customers share about their exprience with our storage and kitchen essensials</div>
            <div className="relative w-full mt-8 order-1">

              {/* Left Arrow */}
              <button
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-400"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Images */}
              <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
              >
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-400"
              >
                <ChevronRight size={24} />
              </button>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default About



