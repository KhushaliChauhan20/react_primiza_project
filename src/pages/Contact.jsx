import {useEffect } from 'react';
import gsap from "gsap";
import contact from '../assets/contact-us.webp'
import contact1 from '../assets/Primiza-contact-us.webp'
import { MapPin, Phone, MailOpen, LucideImport } from 'lucide-react'
import capcha from '../assets/recapcha_img.png'

const Contact = () => {
  useEffect(() => {
      
      const ctx = gsap.context(() => {
  
        // Multiple section animations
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
  
      });
  
      return () => ctx.revert();
    }, []);
  return (
    <>
      <section className="relative w-full min-h-[350px] md:min-h-[400px] flex items-center overflow-hidden">

        <div className="absolute inset-0 ">
          <div className='lg:w-[50%]'></div>
          <div className=' float-end lg:w-[50%] h-80'>
            <img
              src={contact}
              alt="About PRIMIZA"
              className="w-full md:h-full object-cover object-center" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
        </div>

        {/* About Us Content */}
        <div className="relative z-10 mx-6 md:mx-12 lg:mx-6">
          <div className="bg-white rounded-3xl shadow-[0px_2px_12px_rgba(0,0,0,0.50)] 
                             h-45 w-70 lg:h-55 lg:w-100 max-w-[410px] p-8 md:p-12">

            <h1 className="text-4xl md:text-5xl font-bold section1">
              Contact us
            </h1>

            <p className="mt-5 text-lg font-semibold">
              <span className="text-red-600">Home</span> - Contact us
            </p>

          </div>
        </div>

      </section>
      <section>
        <div className='text-center mx-3 text-3xl lg:text-5xl font-bold bg-gradient-to-r from-red-600 to-black bg-clip-text text-transparent heroText'>Get In Touch With Us</div>
        <div className='mx-3 mt-3 text-center text-gray-500'>At PRIMIZA, customer support is our priority. Contact us for product details, order help, or any assistence you need for your home essentials.</div>
        <div className='mt-5 flex justify-center'><hr className='w-20 lg:w-40 border-2' /></div>
        <div className='lg:grid lg:grid-cols-2 ms-7 mt-10 gap-10'>
          <div><img src={contact1} alt="" className='rounded-3xl' /></div>
          <div className='flex items-center w-full'>
            <table className='w-full lg:mt-0 mt-3'>

              <tr>
                <input type="text" placeholder='Your Name' className='border-2 w-[100%] md:w-[48%] border-gray-400 p-3 rounded-2xl' />
                <input type="text" placeholder='Your Email' className='mt-3 md:mx-2 border-2 w-[100%] md:w-[48%] border-gray-400 p-3 rounded-2xl' />
              </tr>
              <tr><input type="text" placeholder='Subject' className='mt-3 border-2 w-[98%] border-gray-400 p-3 rounded-2xl' /></tr>
              <tr><textarea name="" id="" placeholder='Message' className='h-35 mt-3 border-2 w-[98%] border-gray-400 p-3 rounded-2xl'></textarea></tr>
              <tr>
                <div className="mt-3 w-[300px] h-[76px] border border-gray-300 shadow-sm bg-[#fafafa] flex items-center justify-between px-3">

                  {/* Checkbox and Text */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-7 h-7 accent-blue-600 cursor-pointer"
                    />

                    <span className="text-sm text-gray-800">
                      I'm not a robot
                    </span>
                  </div>

                  {/* Right Side */}
                  <div className="flex flex-col items-center">
                    <div className="text-2xl text-blue-600">
                      <icon name="refresh-cw" />
                    </div>

                    <span className="text-[10px] text-gray-500">
                     <img src={capcha} alt="" className='h-15 w-15' />
                    </span>
                  </div>

                </div>
              </tr>
              <tr><button className='w-full bg-red-600 rounded-2xl text-white font-bold py-3 mt-3'>SEND</button></tr>
              <tr>
                <div className='md:flex md:flex-row justify-between mt-10 flex flex-col gap-10 text-center'>

                  <div>
                    <div className='flex justify-center'><div className='h-12 w-12 bg-red-600 text-white rounded-xl flex justify-center items-center'><MapPin /></div></div>
                    <div className='text-xl font-bold'>Address</div><div className='font-semibold text-gray-500'>Mavdi, Rajkot-360004.</div>
                  </div>

                  <div>
                    <div className='flex justify-center'><div className='h-12 w-12 bg-red-600 text-white rounded-xl flex justify-center items-center ms-3'><Phone /></div></div>
                    <div className='text-xl font-bold'>Phone</div><div className='font-semibold text-gray-500'>+91 98247 52511</div>
                  </div>

                  <div>
                    <div className='flex justify-center'><div className='h-12 w-12 bg-red-600 text-white rounded-xl flex justify-center items-center ms-3'><MailOpen /></div></div>
                    <div className='text-xl font-bold'>Email</div><div className='font-semibold text-gray-500'>sales@primiza.in</div>
                  </div>

                </div>

              </tr>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
