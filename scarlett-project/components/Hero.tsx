"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full min-h-[90vh] bg-pink-50 flex items-center justify-center">
      <div className="max-w-6xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* TEXT */}
        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Reveal Your Glow with{" "}
            <span className="text-pink-500">Scarlett</span>
          </h1>

          <p className="text-gray-600 mb-8">
            Produk perawatan kulit terbaik untuk kulit cerah, sehat dan glowing.
          </p>

          <button
            type="button"
            className="bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition"
          >
            Shop Now
          </button>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/scarlett.png"
            alt="Scarlett Product"
            width={400}
            height={400}
            className="object-contain"
            priority
          />
        </div>

      </div>
    </section>
  );
}
