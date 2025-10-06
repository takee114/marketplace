import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";

// import { Spectral } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// const spectral = Spectral({ subsets: ["latin"], variable: "--font-spectral" });

export const metadata = {
  title: "Gode and Million",
  description: "Find your Dream Car",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.webp" sizes="any" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          integrity="sha512-..."
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Spectral:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/assets/favicon.ico" type="image/x-icon" />
      </head>
      <body>
        <ClerkProvider
          publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
        >
          <Header />
          <main className="min-h-screen">{children}</main>

          <Toaster richColors />
        </ClerkProvider>
      </body>
    </html>
  );
}
