
import { Link } from 'react-router-dom'
import { useState } from "react";
import { Menu, X, BookOpen, ChevronDown } from "lucide-react";

import logo from './assets/Logo.png'
import storage from './assets/Blog/2.webp'
import bathroom from './assets/Blog/3.jpg'
import soap from './assets/soap-making.webp'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);

  const products = [
    {
      image: storage,
      name: "Plastic Storage Box",
    },
    {
      image: bathroom,
      name: "PVC Shoe Rack",
    },
    {
      image: soap,
      name: "Silicone Soap Mould",
    },
  ];

  const categories = [
    { name: "Home Storage", path: "/home-storage" },
    { name: "Bathroom Storage", path: "/bathroom-storage" },
    { name: "Kids Play", path: "/kids-play" },
    { name: "Soap Making", path: "/soap-making" },
  ];

  return (
    <header className="relative z-50 bg-white">


      {/* MOBILE AND TABLET NAVBAR */}
      <div className="lg:hidden w-full relative">

        {/* TOP HEADER */}
        <div className="relative flex items-center justify-between px-5 sm:px-8 py-4 shadow-md bg-white">

          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-800"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

          {/* Logo */}
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src={logo}
              alt="PRIMIZA"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110px] sm:w-[140px] object-contain"
            />
          </Link>

          {/* Catalogue Icon */}
          <button className="h-9 w-9 rounded-full bg-red-600 flex items-center justify-center text-white">
            <BookOpen size={20} />
          </button>

        </div>


        {/* MOBILE AND TABLET MENU */}
        {menuOpen && (
          <nav className="absolute top-full left-0 w-full bg-white shadow-lg z-50 flex flex-col gap-5 p-6 font-semibold text-sm">

            {/* HOME */}
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-red-600"
            >
              HOME
            </Link>

            {/* ABOUT US */}
            <Link
              to="/about-us"
              onClick={() => setMenuOpen(false)}
              className="hover:text-red-600"
            >
              ABOUT US
            </Link>


            {/* COLLECTION */}
            <div className="w-full">

              <button
                type="button"
                onClick={() => setCollectionOpen((prev) => !prev)}
                className="flex items-center justify-between w-full py-2"
              >
                <span>COLLECTION</span>

                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${collectionOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {/* SUBMENU */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${collectionOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
                  }`}
              >
                <div className="overflow-hidden">

                  <div className="flex flex-col gap-4 pl-5 py-3 text-gray-600 font-normal">

                    {categories.map((category) => (
                      <Link
                        key={category.path}
                        to={category.path}
                        onClick={() => {
                          setMenuOpen(false);
                          setCollectionOpen(false);
                        }}
                        className="hover:text-red-600"
                      >
                        {category.name}
                      </Link>
                    ))}

                  </div>

                </div>
              </div>

            </div>

            {/* BLOG */}
            <Link
              to="/blog"
              onClick={() => setMenuOpen(false)}
              className="hover:text-red-600"
            >
              BLOG
            </Link>


            {/* CONTACT US */}
            <Link
              to="/contact-us"
              onClick={() => setMenuOpen(false)}
              className="hover:text-red-600"
            >
              CONTACT US
            </Link>


            {/* CATALOGUE */}
            <button className="bg-red-600 text-white px-5 py-3 rounded-md w-full hover:bg-red-700">
              DOWNLOAD CATALOGUE
            </button>

          </nav>
        )}

      </div>

      {/* Desktop Header */}
      <div className="hidden px-7 py-5 lg:flex w-full items-center justify-between">

        <img src={logo} alt="PRIMIZA" className="w-[140px]" />

        <nav className="flex gap-12 font-medium text-sm items-center">

          <Link to="/">HOME</Link>
          <Link to="/about-us">ABOUT US</Link>

          {/* Collection Mega Menu */}
          <div
            className="relative h-full"
            onMouseEnter={() => setCollectionOpen(true)}
            onMouseLeave={() => setCollectionOpen(false)}
          >

            <Link
              to="/collection"
              className="flex items-center gap-1 hover:text-red-500"
            >
              COLLECTION
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${collectionOpen ? "rotate-180" : ""
                  }`}
              />
            </Link>

            {/* Dropdown */}
            {collectionOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-5 z-50">

                <div className="w-[810px] bg-white rounded-3xl shadow-xl p-5 flex gap-5">

                  {/* Categories */}
                  <div className="w-[240px] flex flex-col justify-center gap-5 px-4">

                    {categories.map((category, index) => (
                      <Link
                        key={index}
                        to={category.path}
                        className="text-base font-medium hover:text-red-500 transition"
                      >
                        {category.name}
                      </Link>
                    ))}

                  </div>

                  {/* Product Cards */}
                  <div className="flex flex-1 gap-3">

                    {products.map((product, index) => (
                      <div
                        key={index}
                        className="flex-1 min-w-0 rounded-xl shadow-md p-3 hover:-translate-y-1 transition duration-300"
                      >

                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-[150px] object-cover rounded-lg"
                        />

                        <p className="text-sm mt-4 mb-3">
                          {product.name}
                        </p>

                        <Link
                          to="/collection"
                          className="inline-block bg-[#292929] text-white text-xs font-semibold px-3 py-2 rounded-full hover:bg-red-600 transition"
                        >
                          View Product
                        </Link>

                      </div>
                    ))}

                  </div>

                </div>
              </div>
            )}

          </div>

          <Link to="/blog">BLOG</Link>
          <Link to="/contact-us">CONTACT US</Link>

        </nav>

        {/* Catalogue */}
        <div>
          <button className="group relative z-0 overflow-hidden rounded-full border-2 border-black bg-white px-12 py-3 text-base font-bold uppercase text-black transition-colors duration-500 hover:text-white">
            {/* Button Text */}
            <span className="relative z-20">
              CATALOGUE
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
</div>
        {/* Mobile and Tablet Dropdown */}
        {menuOpen && (
          <nav className="absolute top-full left-0 w-full bg-white shadow-lg z-50 flex flex-col gap-5 p-5 lg:hidden font-semibold text-sm">

            <Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link>

            <Link to="/about-us" onClick={() => setMenuOpen(false)}>ABOUT US</Link>

            <div>

              <button
                onClick={() => setCollectionOpen(!collectionOpen)}
                className="flex items-center justify-between w-full"
              >
                COLLECTION
                <ChevronDown
                  size={17}
                  className={`transition-transform ${collectionOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {collectionOpen && (
                <div className="flex flex-col gap-4 pl-4 pt-4 text-gray-600">

                  {categories.map((category, index) => (
                    <Link
                      key={index}
                      to="/collection"
                      onClick={() => {
                        setMenuOpen(false);
                        setCollectionOpen(false);
                      }}
                    >
                      {category}
                    </Link>
                  ))}

                </div>
              )}

            </div>

            <Link to="/blog" onClick={() => setMenuOpen(false)}>BLOG</Link>

            <Link to="/contact-us" onClick={() => setMenuOpen(false)}>CONTACT US</Link>

          </nav>
        )}

    </header>
  );
};

export default Navbar;
