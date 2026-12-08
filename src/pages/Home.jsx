import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import storage from '../assets/storage_Box/1.webp'
import better from '../assets/Primiza-Home.webp'
import client from '../assets/people.png'
import client1 from '../assets/people1.png'
import indiamart from '../assets/indiamart.png'
import flipkart from '../assets/flipkart.png'
import home_storage from '../assets/Blog/2.webp'
import bathroom_storage from '../assets/bathroom-storagebox.webp'
import kids_play from '../assets/Blog/tent-house.webp'
import soap_making from '../assets/soap-making.webp'
import about_us from '../assets/About_us.webp'
import banner from '../assets/Primiza-full-img.webp'
import review from '../assets/review.webp'
import { ChevronLeft, ChevronRight } from 'lucide-react';
import review1 from '../assets/reviw_img.png'
// Import images
import img1 from "../assets/Blog/tent-house.webp";
import img2 from "../assets/Blog/2.webp";
import img3 from "../assets/Blog/3.jpg";
import img4 from "../assets/Blog/4.webp";
import img5 from "../assets/Blog/5.webp";



const images = [img1, img2, img3, img4, img5];

const Home = () => {
  const bannerRef = useRef(null);
  const bannerImageRef = useRef(null);
  const storageTextRef = useRef(null);
  const countRef = useRef(null);
  const countRef1 = useRef(null);
  const countRef2 = useRef(null);
  const countRef3 = useRef(null);
  const countRef4 = useRef(null);



  useEffect(() => {
    const ctx = gsap.context(() => {

      // Hero text animation
      gsap.fromTo(
        ".heroText",
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
        }
      );

      const animateCounter = (ref, target, suffix, duration, onScroll = false) => {
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: duration,
          ease: "power1.out",

          onUpdate: () => {
            if (ref.current) {
              ref.current.textContent =
                Math.ceil(counter.value).toLocaleString() + suffix;
            }
          },

          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reset",
          },

        });
      };

      // Runs on page load
      animateCounter(countRef, 1000, "+", 3);

      // Runs on scroll
      animateCounter(countRef1, 1000, "+", 3);
      animateCounter(countRef2, 40, "+", 4);
      animateCounter(countRef3, 10, "K+", 5);
      animateCounter(countRef4, 10, "K+", 5);


      // Storage text zoom animation
      gsap.fromTo(
        storageTextRef.current,
        {
          scale: 0.1,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
        }
      );

      // Multiple section animations
      ScrollTrigger.batch(".sectionRef", {
        start: "top 80%",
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

      // Banner zoom animation
      gsap.fromTo(
        bannerImageRef.current,
        {
          scale: 1,
        },
        {
          scale: 2,
          ease: "none",
          scrollTrigger: {
            trigger: bannerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const container = scrollRef.current;

        // Scroll to the next image
        if (
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth - 1
        ) {
          // Go back to the beginning
          container.scrollTo({
            left: 0,
            behavior: "smooth",
          });
        } else {
          container.scrollBy({
            left: 300,
            behavior: "smooth",
          });
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const [current, setCurrent] = useState(2);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const positions = [
    { x: -300, scale: 0.60 },
    { x: -165, scale: 0.78 },
    { x: 0, scale: 1 },
    { x: 165, scale: 0.78 },
    { x: 300, scale: 0.60 },
  ];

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
      <section className="px-4 sm:px-7 mx-auto lg:mt-7 ">
        <div className="flex justify-center">
          {/* Main Heading */}
          <div
            className="w-full md:text-left text-center md:text-[40px] text-[41px] lg:text-[60px] font-bold md:leading-[1.9] lg:leading-[1.5 pt-8 md:pt-12 flex flex-wrap justify-center">

            <div className="heroText"> P<span className="text-red-500">R</span>IMIZA Where </div>

            {/* Storage Image */}
            <span className="relative inline-block align-middle rounded-full overflow-hidden mx-1 sm:mx-2 my-4 md:my-0 lg:my-1">
              <img
                src={storage}
                alt=""
                className=" md:w-[380px] md:h-[70px] w-[400px] h-[70px] lg:w-[420px] lg:h-[100px] object-cover"
              />

              <span className="absolute inset-0 bg-[#ab4e35]/40"></span>

              <span
                ref={storageTextRef}
                className="absolute inset-0 flex items-center justify-center text-white md:text-4xl text-4xl lg:text-5xl font-bold origin-center">
                Storage
              </span>
            </span>

            <div className="heroText">Meets Style</div>

            {/* Better Image */}
            <span className="relative inline-block align-middle rounded-full overflow-hidden sm:mx-2 my-4 md:mt-2 md:mb-0 lg:my-3">
              <img
                src={better}
                alt=""
                className="md:w-[460px] md:h-[70px] w-[400px] h-[70px] lg:w-[480px] lg:h-[100px] object-cover"
              />

              <span className="absolute inset-0 bg-[#ab4e35]/40"></span>

              <span
                className="heroText absolute inset-0 flex items-center justify-center text-white md:text-4xl text-4xl lg:text-5xl font-bold">
                Better
              </span>
            </span>

            <div className="heroText"> Living Starts With Design </div>

          </div>
        </div>

        {/* Description and Clients */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 pt-6 items-center justify-center px-10">

          <div className="break-normal text-base sm:text-[17px] text-justify text-gray-800 ">
            Premium home & kitchen storage solutions designed for modern living.
            From durable organizers to smart space-saving essentials, PRIMIZA
            brings quality, innovation, and long-lasting trust to your everyday life.
          </div>

          <div className="flex items-center justify-center md:justify-start">
            <div className="m-3">
              <img src={client} alt="" />
            </div>

            <div className="ms-2 text-[13px]">
              <div ref={countRef} className="font-bold tracking-[2px]">0+</div>
              <div className="font-bold text-gray-600">Satisfied Clients</div>
            </div>
          </div>

        </div>


        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          {/*Shop Button  */}
          <div>
            <button className="group relative z-0 overflow-hidden rounded-full border-2 border-black bg-black px-12 py-3 text-base font-bold uppercase text-white transition-colors duration-500 hover:text-black">
              {/* Button Text */}
              <span className="relative z-20">
                Shop Collection
              </span>

              {/* Blob 1 */}
              <span className="absolute -bottom-full left-0 z-10 h-12 w-1/3 rounded-full bg-white transition-all duration-300 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

              {/* Blob 2 */}
              <span className="absolute -bottom-full left-[25%] z-10 h-12 w-1/3 rounded-full bg-white transition-all duration-300 delay-75 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

              {/* Blob 3 */}
              <span className="absolute -bottom-full left-1/2 z-10 h-12 w-1/3 rounded-full bg-white transition-all duration-300 delay-150 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

              {/* Blob 4 */}
              <span className="absolute -bottom-full left-[75%] z-10 h-12 w-1/3 rounded-full bg-white transition-all duration-300 delay-200 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

            </button>
          </div>


          {/* <button className="border rounded-full w-full sm:w-65 py-3 bg-black text-white font-bold">
            SHOP COLLECTIONS
          </button> */}

          {/*Learn More Button  */}
          <div>
            <button className="group relative z-0 overflow-hidden rounded-full border-2 border-black bg-white px-12 py-3 text-base font-bold uppercase text-black transition-colors duration-500 hover:text-white">
              {/* Button Text */}
              <span className="relative z-20">
                Learn More
              </span>

              {/* Blob 1 */}
              <span className="absolute -bottom-full left-0 z-10 h-12 w-1/3 rounded-full bg-black transition-all duration-300 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

              {/* Blob 2 */}
              <span className="absolute -bottom-full left-[25%] z-10 h-12 w-1/3 rounded-full bg-black transition-all duration-300 delay-75 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

              {/* Blob 3 */}
              <span className="absolute -bottom-full left-1/2 z-10 h-12 w-1/3 rounded-full bg-black transition-all duration-300 delay-150 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

              {/* Blob 4 */}
              <span className="absolute -bottom-full left-[75%] z-10 h-12 w-1/3 rounded-full bg-black transition-all duration-300 delay-200 ease-out group-hover:bottom-0 group-hover:scale-150">
              </span>

            </button>
          </div>

          {/* <button className="border rounded-full w-full sm:w-50 py-3 border-2 font-semibold">
            LEARN MORE
          </button> */}

        </div>

      </section>


      <section className=" mt-16 md:mt-20 px-4 sm:px-7 mx-auto">

        {/* Heading */}
        <div className="text-center sectionRef">
          <div className="text-base sm:text-xl font-medium">
            Trust & Recognition
          </div>

          <div className="text-2xl sm:text-3xl lg:text-[44px] font-bold mt-2 leading-tight">
            Trusted by India's Biggest Marketplaces
          </div>

          <div className="text-sm sm:text-base lg:text-lg text-gray-500 mt-3">
            Over the years, PRIMIZA has built and India’s Biggest Marketplaces.
          </div>
        </div>


        {/* Marketplace Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 mt-8 gap-6 lg:gap-10 max-w-[950px] w-full min-w-0 mx-auto sectionRef">

          {/* IndiaMART */}
          <div className="flex justify-end min-w-0">
            <div className="border-2 h-[220px] w-full max-w-[380px] rounded-full flex flex-col items-center justify-center shadow-[0_0_15px_3px_rgba(0,0,0,0.3)]">

              <img
                src={indiamart}
                alt="IndiaMART"
                className="max-w-[260px] max-h-20 object-contain"
              />

              <button className="border-2 rounded-full w-40 py-2 font-semibold mt-5">
                Official Partner
              </button>

            </div>
          </div>

          {/* Flipkart */}
          <div className="flex justify-center min-w-0">
            <div className="border-2 h-[220px] w-full max-w-[380px] rounded-full flex flex-col items-center justify-center shadow-[0_0_15px_3px_rgba(0,0,0,0.3)]">

              <img
                src={flipkart}
                alt="Flipkart"
                className="max-w-[160px] max-h-14 object-contain"
              />

              <button className="border-2 rounded-full w-40 py-2 mt-9 font-semibold mt-5">
                Official Partner
              </button>

            </div>
          </div>

        </div>

        <div className="flex justify-center items-center mt-8 gap-3">

          <div>
            <img src={client1} alt="" className="h-10 w-auto" />
          </div>

          <div className="text-[13px]">
            <div ref={countRef1} className="font-bold tracking-[2px]">0+</div>
            <div className="font-bold text-gray-600">Satisfied Clients</div>
          </div>

        </div>

      </section>


      <section className="mt-12 md:mt-16 px-4 sm:px-7 mx-auto">

        {/* Heading */}
        <div className="text-center">
          <div className="text-base sm:text-xl font-medium">
            Categories
          </div>

          <div className="sectionRef text-2xl sm:text-3xl lg:text-[44px] font-bold leading-tight mt-2">
            Discover Our Collections
          </div>

          <div className="text-sm sm:text-base lg:text-lg text-gray-500 mt-3">
            Smart storage essentials designed for every corner of your home.
          </div>
        </div>

        {/* Category Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 sm:gap-8 lg:gap-6 my-9  mx-auto">

          {/* Home Storage */}
          <div className="w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] lg:w-[230px] lg:h-[230px] border-[8px] border-white rounded-full shadow-[0_0_15px_2px_rgba(0,0,0,0.15)] overflow-hidden relative group">

            <img
              src={home_storage}
              alt="Home Storage"
              className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <h2 className="text-white text-sm sm:text-xl lg:text-2xl font-bold text-center">
                Home Storage
              </h2>
            </div>
          </div>

          {/* Bathroom Storage */}
          <div className="w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] lg:w-[230px] lg:h-[230px] border-[8px] border-white rounded-full shadow-[0_0_15px_2px_rgba(0,0,0,0.15)] overflow-hidden relative group">
            <img src={bathroom_storage} alt="Bathroom Storage" className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110" />

            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <h2 className="text-white text-sm sm:text-xl lg:text-2xl font-bold text-center">
                Bathroom Storage
              </h2>
            </div>
          </div>

          {/* Kids Play */}
          <div className="w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] lg:w-[230px] lg:h-[230px] border-[8px] border-white rounded-full shadow-[0_0_15px_2px_rgba(0,0,0,0.15)] overflow-hidden relative group">
            <img src={kids_play} alt="Kids Play" className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110" />

            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <h2 className="text-white text-sm sm:text-xl lg:text-2xl font-bold text-center">
                Kids Play
              </h2>
            </div>
          </div>

          {/* Soap Making */}
          <div className="w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] lg:w-[230px] lg:h-[230px] border-[8px] border-white rounded-full shadow-[0_0_15px_2px_rgba(0,0,0,0.15)] overflow-hidden relative group">
            <img src={soap_making} alt="Soap Making" className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110" />

            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <h2 className="text-white text-sm sm:text-xl lg:text-2xl font-bold text-center">
                Soap Making
              </h2>
            </div>
          </div>

        </div>
      </section>



      <section className="mt-20 md:mt-30 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-fit lg:h-[400px] mx-4 md:mx-8 gap-6 lg:gap-8">

          {/* Image Section */}
          <div className="h-[300px] sm:h-[400px] lg:h-full overflow-hidden rounded-t-2xl relative">

            <img
              src={about_us}
              alt=""
              className="h-full w-full object-cover object-[center_93%]"
            />

            <div className="absolute bottom-0 right-0 w-45 h-15 rounded-tl-3xl bg-white p-2">
              <button className="rounded-full border m-3 px-7 py-2 text-white bg-gradient-to-r from-black to-pink-600 text-md font-semibold">
                About Us
              </button>
            </div>

          </div>

          {/* Text Section */}
          <div className="flex flex-col justify-center">

            <div className="sectionRef text-lg md:text-xl font-medium">
              About Product Quality
            </div>

            <div className="sectionRef text-3xl sm:text-4xl lg:text-[41px] font-bold leading-tight lg:leading-[45px] mt-2">
              The Best Quality Home & Kitchen Essentials
            </div>

            <div className="text-gray-600 font-bold text-base md:text-lg mt-4 leading-6">
              Thoughtfully designed products crafted to make everyday living easier, stylish, and organized.
            </div>

            <div className="text-gray-500 text-base md:text-[17px] mt-4 leading-7">
              PRIMIZA brings you a curated range of thoughtfully designed home, kitchen, and storage essentials. From durable cookware to smart organizers, every product is crafted to make daily living easier, stylish, and more efficient. Discover quality you can trust—built for every modern home.
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 text-center md:text-left lg:text-left">

              <div>
                <div ref={countRef2} className="text-4xl font-black [-webkit-text-stroke:1px_black] text-white">
                  0+
                </div>
                <div className="font-bold mt-2">Product Range</div>
              </div>

              <div>
                <div ref={countRef3} className="text-4xl font-black [-webkit-text-stroke:1px_black] text-white">
                  10K+
                </div>
                <div className="font-bold mt-2">Happy Customers</div>
              </div>

              <div>
                <div ref={countRef4} className="text-4xl font-black [-webkit-text-stroke:1px_black] text-white">
                  10K+
                </div>
                <div className="font-bold mt-2">Products Delivered</div>
              </div>

            </div>

          </div>
        </div>
      </section>


      <section className="mt-16 md:mt-20 px-4 mx-auto">

        <div className="flex justify-center">
          <div className=" sectionRef text-center text-3xl sm:text-4xl lg:text-[43px] max-w-[400px] font-bold">
            We Sell Quality Products for Better Living
          </div>
        </div>

        <div className="flex justify-center md:mt-5 lg:mt-0 mt-4">

          <div
            ref={bannerRef}
            className="w-full h-[220px] sm:h-[300px] md:h-[380px] lg:h-[500px] overflow-hidden rounded-2xl flex justify-center items-center "
          >
            <div className="h-[250px] w-[550px] rounded-2xl "><img
              ref={bannerImageRef}
              src={banner}
              alt="PRIMIZA products"
              className="w-full h-full rounded-2xl object-cover"
            />
            </div>
          </div>

        </div>

      </section>

      <section className='mt-20 mx-auto'>
        <div className='text-center text-xl font-semibold leading-[19px] '>Blog Section</div>
        <div className=' sectionRef text-center text-[44px] font-bold leading-[50px]'>Our Latest Blog </div>
        <div className='text-center text-gray-500 text-lg leading-[20px]'>Insight, ideas, and inspiration for better home organization & smart living</div>
        <div className="w-full pt-10">

          {/* Carousel */}
          <div className="relative mx-auto flex h-[450px] w-full max-w-[1000px] items-center justify-center">

            {images.map((image, index) => {
              let offset = (index - current + images.length) % images.length;

              if (offset > 2) offset -= images.length;

              const position = positions[offset + 2];

              return (
                <div
                  key={index}
                  className="absolute left-1/2 top-1/2 h-[420px] w-[310px] overflow-hidden rounded-3xl shadow-xl transition-all duration-700 ease-in-out"
                  style={{
                    transform: `translate(-50%, -50%) translateX(${position.x}px) scale(${position.scale})`,
                    zIndex: 10 - Math.abs(offset),
                    opacity: offset === 0 ? 1 : 0.7,
                  }}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}
            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black text-2xl text-white"
            >
              ‹
            </button>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black text-2xl text-white"
            >
              ›
            </button>

          </div>

          {/* Slider Dots */}
          <div className="flex justify-center gap-3 mt-5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${current === index
                  ? "w-8 bg-black"
                  : "w-2.5 bg-gray-300"
                  }`}
              />
            ))}
          </div>

          {/* Blog Heading */}
          <div className="mt-8 text-center">
            <h2 className="text-3xl font-semibold">
              Why Every Child Needs a Tent House: Benefits, Creativity & Smart Play Ideas
            </h2>

            <p className="mt-3 text-lg tracking-[3px] text-gray-500">
              BLOG
            </p>
          </div>

        </div>

      </section >

      <section className="mt-10 m-4 mx-auto">
        <div className='md:grid md:grid-cols-2 lg:mx-8 lg:gap-10 md:m-3 md:gap-5'>
          <div className="float-end">
            <img src={review} alt="" className='rounded-3xl md:h-full w-full object-cover' />
          </div>
          <div className='flex flex-col justify-center'>
            <div className='sectionRef text-2xl font-medium mt-3 '>Testimonials</div>
            <div className='sectionRef text-[35px] font-bold md:leading-[50px] leading-[1.2] mt-3 '>What our customers say</div>
            <div className=' text-gray-700 font-bold text-lg sm:leading-[1.4] md:leading-[20px] md:mt-4 mt-3'>Real feedback from happy customers who trust our storage and kitchen solutions.</div>
            <div className='text-gray-600 text-[17px] mt-3'>At PRIMIZA, we're committed to providing reliable, well-designed products that evaluate everyday living. Here's what our happy customers share about their exprience with our storage and kitchen essensials</div>
            <div className="relative w-full">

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
                className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide mt-5"
              >
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
                <img src={review1} className="w-[280px] shrink-0 snap-start rounded-2xl" />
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

export default Home
