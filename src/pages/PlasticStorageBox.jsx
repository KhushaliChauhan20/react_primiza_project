import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import img1 from '../assets/storage_Box/1.webp'
import img2 from '../assets/storage_Box/2.webp'
import img3 from '../assets/storage_Box/3.webp'
import img4 from '../assets/storage_Box/4.webp'
import img5 from '../assets/storage_Box/5.webp'
import img6 from '../assets/storage_Box/6.webp'
import shoerack from '../assets/Blog/3.jpg'
import soapmold from '../assets/soap-making.webp'
import tenthouse from '../assets/tent-house.webp'
import bathroom from '../assets/bathroom-storagebox.webp'
const productImages = [
  img1,img2,img3,img4,img5,img6
];

const products = [
  {
    title: "PVC Shoe Rack",
    image: shoerack,
  },
  {
    title: "Silicone Soap Mould",
    image:soapmold,
  },
  {
    title: "Tent House",
    image: tenthouse,
  },
  {
    title: "Bathroom Storage Cabinet",
    image:bathroom,
  },
];

const description = [
  "This is a modular plastic storage box designed for home organization. It features a front-opening double door with orange handles for easy access, even when stacked. The semi-transparent smoked plastic body allows visibility of the contents without needing to open the box. The box includes side handles for convenient lifting and a flat, reinforced top for stable stacking. Suitable for storing clothes, toys, accessories, kitchen items, tools, and more.",
];

const specifications = [
  "General Material: High-quality polypropylene (PP) plastic",
  "Design: Front-opening door with dual orange handles",
  "Body Color: Smoky transparent grey",
  "Lid & Base Color: White",
  "Handle Color: Orange",
  "Side Handles: Integrated, easy-grip",
  "Stackable: Yes, flat reinforced top",
];

const features = [
  "Front door opening for easy access, even when stacked",
  "Semi-transparent body to view contents",
  "Durable and sturdy PP construction",
  "Ventilation pattern on sides",
  "Space-saving modular design",
  "Smooth pull handles",
  "Ideal for bedroom, kitchen, office, and garage storage",
];

const uses = [
  "Clothing & linens",
  "Toys & kids' items",
  "Office supplies",
  "Kitchen dry storage",
  "Tools & household accessories",
  "Seasonal items",
];

const PlasticStorageBox = () => {
  const [activeImage, setActiveImage] = useState(productImages[0]);
  const [activeTab, setActiveTab] = useState("description");

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/919824752511?text=Hello,%20I%20am%20interested%20in%20the%20Plastic%20Storage%20Box.",
      "_blank"
    );
  };

  return (
    <main className="w-full overflow-hidden bg-white text-[#292929]">

      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-3 text-sm">
        <span className="text-[#ab4e35]">Home</span>
        <span className="mx-2">/</span>
        <span>Plastic Storage Box</span>
      </div>

      {/* Product Section */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-12 md:py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Main Product Image */}
          <div className="w-full h-[280px] sm:h-[350px] lg:h-[420px] flex items-center justify-center">
            <img
              src={activeImage}
              alt="Plastic Storage Box"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <h1 className="text-2xl sm:text-3xl font-semibold mb-4">
              Plastic Storage Box
            </h1>

            <p className="text-md sm:text-base leading-7 text-gray-500">
              This is a modular plastic storage box designed for home
              organization. It features a front-opening double door with
              orange handles for easy access, even when stacked. The
              semi-transparent smoked plastic body allows visibility of
              the contents without needing to open the box. The box includes
              side handles for convenient lifting and a flat, reinforced
              top for stable stacking. Suitable for storing clothes, toys,
              accessories, kitchen items, tools, and more.
            </p>

            <button
              onClick={openWhatsApp}
              className="mt-5 flex items-center gap-2 bg-[#20a66a] hover:bg-[#168a55] text-white rounded-full px-5 py-3 text-sm w-fit transition duration-300"
            >
              <FaWhatsapp size={17} />
              Inquiry now
            </button>
          </div>
        </div>

        {/* Product Thumbnails */}
        <div className="flex gap-3 sm:gap-5 mt-12 md:mt-20 overflow-x-auto pb-3">
          {productImages.map((image, index) => (
            <button
              key={image}
              onClick={() => setActiveImage(image)}
              className={`shrink-0 w-[65px] h-[65px] sm:w-[85px] sm:h-[85px] opacity-[0.4] border rounded-md overflow-hidden transition ${
                activeImage === image
                  ? "border-black border-2 opacity-[1]"
                  : "border-gray-200 hover:border-gray-500 "
              }`}
            >
              <img
                src={image}
                alt={`Product view ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Product Tabs */}
        <div className="mt-5">

          <div className="flex gap-8 border-b border-gray-200">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 text-xl sm:text-base font-semibold border-b-2 transition ${
                activeTab === "description"
                  ? "border-[#ab4e35] text-[#292929]"
                  : "border-transparent text-gray-500"
              }`}
            >
              Description
            </button>

            <button
              onClick={() => setActiveTab("additional")}
              className={`pb-3 text-lg sm:text-base font-bold border-b-2 transition ${
                activeTab === "additional"
                  ? "border-[#ab4e35] text-[#292929]"
                  : "border-transparent text-gray-500"
              }`}
            >
              Additional Detail
            </button>
          </div>

          {/* Tab Content */}
          <div className="mt-4 rounded-xl border border-gray-100 shadow-[0px_2px_12px_rgba(0,0,0,0.10)] p-5 sm:p-8 min-h-[500px]">

            {activeTab === "description" ? (
              <div className="text-lg  leading-7">

                <p className="mb-4">
                  {description[0]}
                </p>

                <h3 className="font-bold text-gray-800 mb-2">
                  Specifications
                </h3>

                <ul className="space-y-2 mb-5">
                  {specifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3 className="font-bold text-gray-800 mb-2">
                  Dimensions (Estimated based on image; can be adjusted if exact size is known)
                </h3>

                <ul className="space-y-2 mb-5">
                  <li>Length: 45–50 cm</li>
                  <li>Width: 30–35 cm</li>
                  <li>Height: 25–30 cm</li>
                </ul>

                <h3 className="font-bold text-gray-800 mb-2">
                  Features
                </h3>

                <ul className="space-y-2 mb-5">
                  {features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3 className="font-bold text-gray-800 mb-2">
                  Recommended Uses
                </h3>

                <ul className="space-y-2">
                  {uses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

              </div>
            ) : (
              <div className="text-lg text-gray-600 leading-7">
                <h3 className="font-bold text-black mb-3">
                  Additional Product Details
                </h3>

                <p>
                  The Plastic Storage Box is designed for convenient
                  everyday storage. Its front-opening design, transparent
                  body and stackable construction make it suitable for
                  organizing different household essentials.
                </p>

                <p className="mt-4">
                  For product availability, dimensions, pricing and bulk
                  orders, please contact the PRIMIZA team.
                </p>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Explore More Products */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-10 md:py-16">

        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Explore More PRIMIZA Favorites
          </h2>

          <p className="text-sm text-gray-500 mt-3">
            Find products that pair beautifully with your selection—crafted
            for convenience, durability, and modern Indian homes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

          {products.map((product) => (
            <div
              key={product.title}
              className="rounded-xl border border-gray-100 p-2 sm:p-3 shadow-sm hover:shadow-lg transition duration-300"
            >
              <div className="w-full aspect-square overflow-hidden rounded-lg">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="text-xs sm:text-sm mt-3 font-medium">
                {product.title}
              </h3>

              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/919824752511?text=Hello,%20I%20am%20interested%20in%20" +
                      encodeURIComponent(product.title),
                    "_blank"
                  )
                }
                className="mt-2 bg-[#292929] hover:bg-[#ab4e35] text-white rounded-full px-3 py-2 text-[10px] sm:text-xs transition"
              >
                View Product
              </button>
            </div>
          ))}

        </div>
      </section>

    </main>
  );
};

export default PlasticStorageBox;
