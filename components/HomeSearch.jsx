"use client";

import { processImageSearch } from "@/actions/home";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useFetch from "@/hooks/use-fetch";
import { Camera, Loader2, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";

export function HomeSearch() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchImage, setSearchImage] = useState(null);
  const [isImageSearchActive, setIsImageSearchActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile view
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Use the useFetch hook for image processing
  const {
    loading: isProcessing,
    fn: processImageFn,
    data: processResult,
    error: processError,
  } = useFetch(processImageSearch);

  // Handle process result and errors
  useEffect(() => {
    if (processResult?.success) {
      const params = new URLSearchParams();
      if (processResult.data.make) params.set("make", processResult.data.make);
      if (processResult.data.bodyType) params.set("bodyType", processResult.data.bodyType);
      if (processResult.data.color) params.set("color", processResult.data.color);
      router.push(`/cars?${params.toString()}`);
    }
  }, [processResult, router]);

  useEffect(() => {
    if (processError) {
      toast.error(
        "Failed to analyze image: " + (processError.message || "Unknown error")
      );
    }
  }, [processError]);

  // Handle image upload with react-dropzone
  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }
    setSearchImage(file);
    toast.message("Analyzing image...");
    await processImageFn(file);
  };

  const { getRootProps, getInputProps, isDragReject, open } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".jpg", ".png"] },
    maxFiles: 1,
    noClick: true,
    useFsAccessApi: false,
    noKeyboard: true,
  });

  // Handle text search
  const handleTextSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      toast.error("Please enter a search term");
      return;
    }
    setIsSubmitting(true);
    router.push(`/cars?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div>
      {/* Hidden input for programmatic file dialog */}
      <input
        {...getInputProps({
          capture: isMobile ? undefined : "environment", // allow gallery on mobile
        })}
        style={{ display: "none" }}
      />
      <form onSubmit={handleTextSearch}>
        <div className="relative flex items-center">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" />
          <Input
            type="text"
            placeholder={isMobile ? "Search cars..." : "Enter make, model, or use our AI Image Search..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-32 md:pr-40 py-6 w-full rounded-full border-brand-navy/60 bg-brand-white text-brand-navy placeholder:text-xs md:placeholder:text-base shadow-sm"
            disabled={isSubmitting}
          />
          {/* Camera / Image Search Button */}
          <div className="absolute right-24 md:right-32 top-1/2 -translate-y-1/2">
            <Camera
              size={35}
              onClick={() => {
                if (isSubmitting) return;
                setIsImageSearchActive(true);
                requestAnimationFrame(() => open());
              }}
              className={`cursor-pointer rounded-xl p-1.5 transition-colors duration-200 ${
                isImageSearchActive
                  ? "bg-brand-white text-brand-navy"
                  : "bg-brand-navy/10 text-brand-navy/70"
              } hover:bg-brand-white hover:text-brand-navy ${isSubmitting ? "pointer-events-none opacity-50" : ""}`}
            />
          </div>
          <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full" disabled={isSubmitting}>
            Search
          </Button>
        </div>
      </form>

      {isImageSearchActive && (
        <div className="mt-4">
          <div className="border-2 border-dashed border-brand-navy/20 rounded-3xl p-6 text-center">
            <div {...getRootProps()} className="cursor-pointer">
              <p className="text-brand-navy/70 mb-2">
                {isProcessing ? "Analyzing image..." : "Select an image to start analysis"}
              </p>
              {isDragReject && <p className="text-brand-gold mb-2">Invalid image type</p>}
              <p className="text-brand-navy/50 text-sm">Supports: JPG, PNG (max 5MB)</p>
            </div>
          </div>
        </div>
      )}

      {(isProcessing || isSubmitting) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="flex items-center gap-3 bg-white/90 text-brand-navy px-5 py-3 rounded-full shadow-lg">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Enter make,model or use image</span>
          </div>
        </div>
      )}
    </div>
  );
}
