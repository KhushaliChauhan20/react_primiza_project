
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

      {/* Mobile and Tablet Header */}
      <div className="lg:hidden flex w-full items-center justify-between py-4 px-8 shadow-md">

        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

        <img
          src={logo}
          alt="PRIMIZA"
          className="absolute left-1/2 -translate-x-1/2 w-[100px] sm:w-[200px] object-contain"
        />

        <button className="h-9 w-9 rounded-full bg-red-600 flex items-center justify-center text-white">
          <BookOpen size={20} />
        </button>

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
        <button className="relative inline-flex items-center justify-center overflow-hidden hover:text-white bg-white group border-2 rounded-full px-12 py-2 font-semibold text-lg">

          <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-black rounded-full group-hover:w-56 group-hover:h-70"></span>

          <span className="relative">CATALOGUE</span>

        </button>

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
