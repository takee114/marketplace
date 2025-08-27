"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/button";

const BackButton = () => {
  const router = useRouter();
  const pathname = usePathname();

  if (!pathname || pathname === "/") return null;

  const handleBack = () => {
    // Try to go back; if it doesn't navigate, fall back to home
    router.back();
    // As a safety, also push home after a short delay in case there's no history
    setTimeout(() => {
      if (window && window.location.pathname === pathname) {
        router.push("/");
      }
    }, 150);
  };

  return (
    <Button variant="outline" className="flex items-center gap-2" onClick={handleBack}>
      <ArrowLeft size={18} />
      <span className="hidden md:inline">Back</span>
    </Button>
  );
};

export default BackButton;


