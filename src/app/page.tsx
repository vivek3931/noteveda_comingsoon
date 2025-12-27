import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { WhyNoteveda } from "@/components/sections/WhyNoteveda";
import { Progress } from "@/components/sections/Progress";
import { EarlyAccess } from "@/components/sections/EarlyAccess";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Noteveda",
    "url": "https://noteveda.com", // Placeholder URL
    "description": "Your Central Hub for Quality Academic Notes & Papers",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://noteveda.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <main className="min-h-screen bg-white text-black selection:bg-black selection:text-white animate-fade-in">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <Hero />
      <Features />
      <WhyNoteveda />
      <Progress />
      <EarlyAccess />
      <Footer />
    </main>
  );
}
