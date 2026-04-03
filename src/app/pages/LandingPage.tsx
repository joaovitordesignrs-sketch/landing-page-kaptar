import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { Hero } from "@/app/components/Hero";
import { Definition } from "@/app/components/Definition";
import { TargetAudience } from "@/app/components/TargetAudience";
import { SocialProof } from "@/app/components/SocialProof";
import { FAQ } from "@/app/components/FAQ";
import { Footer } from "@/app/components/Footer";
import { Toaster } from "sonner";
import { LoadingScreen } from "@/app/components/LoadingScreen";

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen font-sans antialiased bg-[#050505] text-white selection:bg-[#CCFF00] selection:text-black">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <main className="flex flex-col">
            <Hero />
            <Definition />
            <TargetAudience />
            <SocialProof />
            <FAQ />
            <Footer />
          </main>
        )}
      </AnimatePresence>
      
      {!isLoading && <Toaster position="top-center" theme="dark" />}
    </div>
  );
}