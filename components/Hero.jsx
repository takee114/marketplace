"use client";

import { HomeSearch } from "./HomeSearch";
export default function Hero() {
  return (
    <section className="relative h-[600px] bg-brand-navy overflow-hidden">
    {/* Background image */}
    <img
      src="/Lamborghini_Huracan.webp"
      alt="Luxury sports car on a scenic road at sunset"
      className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none select-none"
      aria-hidden="true"
    />
    {/* Gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" aria-hidden="true" />

    {/* Foreground content */}
    <div className="relative z-10 h-full">
      <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 italic ">
          Welcome to Gode and Million Car Market
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Explore premium vehicles, place your order, or request import
          services tailored just for you.
        </p>

        <div className="w-full max-w-2xl px-2 relative z-20">
          <HomeSearch />
        </div>
      </div>
    </div>
  </section>
  );
}