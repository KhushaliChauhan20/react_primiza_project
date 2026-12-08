const BlobButton = ({ children = "Blob Button" }) => {
  return (
    <button className="group relative z-0 overflow-hidden rounded-full border-2 border-black bg-white px-12 py-5 text-base font-bold uppercase text-black transition-colors duration-500 hover:text-white">

      {/* Button Text */}
      <span className="relative z-20">
        {children}
      </span>

      {/* Blob 1 */}
      <span className="absolute -bottom-full left-0 z-10 h-full w-1/3 rounded-full bg-black transition-all duration-500 ease-out group-hover:bottom-0 group-hover:scale-150">
      </span>

      {/* Blob 2 */}
      <span className="absolute -bottom-full left-[25%] z-10 h-full w-1/3 rounded-full bg-black transition-all duration-500 delay-75 ease-out group-hover:bottom-0 group-hover:scale-150">
      </span>

      {/* Blob 3 */}
      <span className="absolute -bottom-full left-1/2 z-10 h-full w-1/3 rounded-full bg-black transition-all duration-500 delay-150 ease-out group-hover:bottom-0 group-hover:scale-150">
      </span>

      {/* Blob 4 */}
      <span className="absolute -bottom-full left-[75%] z-10 h-full w-1/3 rounded-full bg-black transition-all duration-500 delay-200 ease-out group-hover:bottom-0 group-hover:scale-150">
      </span>

    </button>
  );
};


export default BlobButton
