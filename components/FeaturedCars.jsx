import { Button } from "./ui/button";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { featuredCars } from "@/lib/data";
import { CarCard } from "./CarCard";
import { getFeaturedCars } from "@/actions/home";
export default async function FeaturedCars() {
  const featuredCars = await getFeaturedCars();
    return (
        <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Featured Vehicles</h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                Explore More <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>
    )
}