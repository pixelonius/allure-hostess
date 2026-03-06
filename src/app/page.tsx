import fs from "fs";
import path from "path";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ModelsGallery from "@/components/sections/ModelsGallery";
import Events from "@/components/sections/Events";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

function getModelPhotos(): string[] {
  const dir = path.join(process.cwd(), "public", "images", "models");
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort()
      .map((f) => `/images/models/${f}`);
  } catch {
    return [];
  }
}

export default function Home() {
  const photos = getModelPhotos();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ModelsGallery photos={photos} />
        {/* <Events /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
