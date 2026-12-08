import img from '../assets/box.webp';
import logo from '../assets/Logo.png'
import {Phone ,MailOpen ,MapPin  } from 'lucide-react'
import {FaFacebookF ,FaInstagram, FaYoutube} from 'react-icons/fa'

const Footer = () => {
    return (
        <>
          
<footer className="mx-4 md:mx-7 mt-20 md:mt-30 mb-4">

  {/* Offer Banner */}
  <div className="w-full bg-gradient-to-r from-black to-pink-600 rounded-3xl">

    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] items-center">

      {/* Image */}
      <div className="flex justify-center md:justify-start relative -top-20">
        <img
          src={img}
          alt=""
          className=" w-[220px] sm:w-[280px] md:w-full max-h-[280px] md:max-h-[350px] object-contain md:-mt-10 m-0"
        />
      </div>

      {/* Text */}
      <div className="text-white px-6 pb-8 md:px-8 lg:px-16 md:py-12">
        <div className="text-2xl sm:text-3xl font-semibold">
          Check out new collections
        </div>

        <div className="mt-4 text-sm sm:text-base">
          Fresh kitchen essentials just dropped — sleek cookware, smart organizers & stunning serveware. Upgrade your cooking game today!
        </div>

        <div className="mt-5">
          <div>
          <button className="group relative z-0 overflow-hidden rounded-full border-2 border-black bg-white px-12 py-3 text-base font-bold uppercase text-black transition-colors duration-500 hover:text-white">
            {/* Button Text */}
            <span className="relative z-20">
              GET OFFER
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
          {/* <button className="border rounded-full px-8 py-2 border-2 font-semibold text-base sm:text-lg bg-white text-black">
            GET OFFER
          </button> */}
        </div>
      </div>

    </div>
  </div>


  {/* Footer Information */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-10 gap-8 mx-2">

    {/* Company Details */}
    <div>
      <img src={logo} alt="" className="w-40" />

      <div className="mt-3 text-justify text-gray-600">
        PRIMIZA delivers smart, reliable home and kitchen essentials designed to make everyday living easier. From storage solutions to kitchen tools, we focus on quality, durability, and thoughtful design for every home.
      </div>
    </div>

    {/* Information */}
    <div className="grid content-start gap-4">
      <div className="font-bold text-lg">Information</div>
      <div><a href="">Home Storage</a></div>
      <div><a href="">Bathroom Storage</a></div>
      <div><a href="">Kids Play</a></div>
      <div><a href="">Soap Making</a></div>
      <div><a href="">DrinkWare & Daily Essentials</a></div>
    </div>

    {/* Quick Links */}
    <div className="grid content-start gap-4">
      <div className="font-bold text-lg">Quick Link</div>
      <div><a href="">Home</a></div>
      <div><a href="">About us</a></div>
      <div><a href="">Blog</a></div>
      <div><a href="">Contact us</a></div>
    </div>

    {/* Contact Details */}
    <div className="grid content-start gap-6">

      <div className="flex items-start">
        <div className="h-10 w-10 shrink-0 bg-red-600 flex justify-center items-center text-white">
          <Phone />
        </div>  
        <div className="ms-3 min-w-0">
          <div className="font-semibold">Phone</div>
          <div>+919824752511</div>
        </div>
      </div>

      <div className="flex items-start">
        <div className="h-10 w-10 shrink-0 bg-red-600 flex justify-center items-center text-white">
          <MailOpen />
        </div>
        <div className="ms-3 min-w-0">
          <div className="font-semibold">Email</div>
          <div className="break-all">sales@primiza.in</div>
        </div>
      </div>

      <div className="flex items-start">
        <div className="h-10 w-10 shrink-0 bg-red-600 flex justify-center items-center text-white">
          <MapPin />
        </div>
        <div className="ms-3 min-w-0">
          <div className="font-semibold">Address</div>
          <div>Mavdi, Rajkot-360004</div>
        </div>
      </div>

    </div>
  </div>


  {/* Copyright and Social Icons */}
  <hr className="border-gray-300 mt-8" />

  <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-4 text-center md:text-left">

    <div className="text-sm text-gray-600">
      2025 Copyright by Primiza. All rights reserved & Designed By DiGi-Trend
    </div>

    <div className="flex gap-3">
      <div className="h-9 w-9 rounded-full bg-black flex justify-center items-center text-white">
        <FaFacebookF />
      </div>

      <div className="h-9 w-9 rounded-full bg-black flex justify-center items-center text-white">
        <FaInstagram />
      </div>

      <div className="h-9 w-9 rounded-full bg-black flex justify-center items-center text-white">
        <FaYoutube />
      </div>
    </div>

  </div>

</footer>
        </>
    )
}

export default Footer
