"use client";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { ArrowLeft, CarFront, Heart, Layout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import BackButton from "./BackButton";
import { Button } from "./ui/button";

export default function HeaderClient({ isAdminPage = false, isAdmin = false }) {
  const { user, isLoaded, isSignedIn } = useUser();

  // Avoid rendering until Clerk user is fully loaded to prevent role-based flicker
  if (!isLoaded) {
    return null;
  }

  const isAdminFromClient = isSignedIn && user?.publicMetadata?.role === "ADMIN";
  const isAdminEffective = isAdmin || isAdminFromClient;
  return (
    <header className="fixed top-0 w-full bg-brand-white/80 backdrop-blur-md z-50 border-b border-brand-navy/10">
      <nav className="mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={isAdminPage ? "/admin" : "/"} className="flex items-center">
          <Image
            src={"/logo.webp"}
            alt="Logo"
            width={240}
            height={72}
            className="h-16 w-auto object-contain  hover:scale-115 transition-transform duration-300 rounded-lg"
          />
          <span className="ml-3 hidden md:inline text-brand-navy text-xl font-bold">Gode and Million Car Market</span>
        </Link>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4">
          {/* Back button for non-home pages */}
          {!isAdminPage ? <BackButton /> : <></>}
          {isAdminPage ? (
            <>
              <Link href="/">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft size={18} />
                  <span>Back to App</span>
                </Button>
              </Link>
            </>
          ) : (
            <SignedIn>
              {!isAdminEffective && (
                <Link href="/reservations" className="text-brand-navy/70 hover:text-brand-navy flex items-center gap-2">
                  <Button variant="outline">
                    <CarFront size={18} />
                    <span className="hidden md:inline">My Reservations</span>
                  </Button>
                </Link>
              )}
              <a href="/saved-cars">
                <Button className="flex items-center gap-2">
                  <Heart size={18} />
                  <span className="hidden md:inline">Saved Cars</span>
                </Button>
              </a>
              {isAdminEffective && (
                <Link href="/admin">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Layout size={18} />
                    <span className="hidden md:inline">Admin Portal</span>
                  </Button>
                </Link>
              )}
            </SignedIn>
          )}

          <SignedOut>
            {!isAdminPage && (
              <SignInButton forceRedirectUrl="/">
                <Button variant="outline">Login</Button>
              </SignInButton>
            )}
          </SignedOut>

          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
}


