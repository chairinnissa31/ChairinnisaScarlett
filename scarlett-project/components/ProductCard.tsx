"use client";

import Image from "next/image";

export default function ProductCard({
  title = "No Title",
  price = "Rp 0",
  image = "/product2.png",
}) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 relative text-center hover:shadow-lg transition">

      {/* BADGE */}
      <span className="absolute top-3 right-3 bg-pink-500 text-white text-xs px-3 py-1 rounded-full">
        Best Seller
      </span>

      {/* IMAGE */}
      <div className="w-full flex justify-center">
        <Image
          src={image}
          alt={title}
          width={200}
          height={200}
          className="object-contain"
        />
      </div>

      {/* TITLE */}
      <h3 className="mt-4 font-semibold text-lg text-pink-500">
        {title}
      </h3>

      {/* PRICE */}
      <p className="font-bold mt-2 text-xl text-gray-800">
        {price}
      </p>

      {/* BUTTON */}
      <button
        type="button"
        className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition-all"
      >
        Buy Now
      </button>

    </div>
  );
}
