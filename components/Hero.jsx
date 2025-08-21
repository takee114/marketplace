"use client";

import { useEffect, useState } from "react";
import { HomeSearch } from "./HomeSearch";
export default function Hero() {
  return (
    <section className="relative h-[600px] bg-brand-navy">
    <img
      src="/Lamborghini_Huracan.webp"
      alt="Luxury sports car on a scenic road at sunset"
      className="w-full h-full object-cover opacity-70"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent">
      <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 italic ">
          Welcome to Gode and Million Car Market
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl">
          Explore premium vehicles, place your order, or request import
          services tailored just for you.
        </p>

        <div className="w-full max-w-2xl px-2">
          <HomeSearch />
        </div>
      </div>
    </div>
  </section>
  );
}