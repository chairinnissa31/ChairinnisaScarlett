import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section className="px-10 py-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10 text-pink-500">
          Best Seller Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <ProductCard
            title="Scarlett Brightening Shower Scrub"
            price="Rp 75.000"
            image="/product1.png"
          />

          <ProductCard
            title="Scarlett Whitening Body Lotion"
            price="Rp 68.000"
            image="/product2.png"
          />

          <ProductCard
            title="Scarlett Acne Serum"
            price="Rp 89.000"
            image="/product3.png"
          />

        </div>
      </section>
    </main>
  );
}
