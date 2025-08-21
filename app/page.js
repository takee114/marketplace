
import BrowseByBodyType from "@/components/BrowseByBodyType";
import BrowseByMake from "@/components/BrowseByMake";
import FAQ from "@/components/Faq";
import FeaturedCars from "@/components/FeaturedCars";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Calendar, Car, Shield } from "lucide-react";
export default async function Home() {
  

  return (
    <div className="flex flex-col pt-20">
      {/* Hero Section */}
      <Hero />
      {/* Featured Cars */}
      <FeaturedCars />

      {/* Browse by Make */}
      <BrowseByMake />

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">
            Why Buy from Gode and Million
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand-gold/20 text-brand-navy rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Trusted Import Experts</h3>
              <p className="text-brand-navy/70">
                We help you source vehicles directly from global markets with
                guaranteed quality.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-brand-gold/20 text-brand-navy rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Order & Schedule Easily
              </h3>
              <p className="text-brand-navy/70">
                Place your custom car order and choose a delivery timeline that
                fits your needs.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-brand-gold/20 text-brand-navy rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Reliable and Secure</h3>
              <p className="text-brand-navy/70">
                Transparent pricing, verified listings, and support from order
                to delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Body Type */}
      <BrowseByBodyType />

      {/* FAQ Section */}
      <FAQ />

      {/* Call to Action */}
      {/* <section className="py-16 dotted-background text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Start Your Car Buying Journey with Gode and Million
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Browse, order, or import your next vehicle with ease. We're here to
            deliver the perfect car for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/cars">Browse All Vehicles</Link>
            </Button>
            <SignedOut>
              <Button size="lg" asChild>
                <Link href="/sign-up">Get Started</Link>
              </Button>
            </SignedOut>
          </div>
        </div>
      </section> */}
    <Footer />
    </div>
  );
}
