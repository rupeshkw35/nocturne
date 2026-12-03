import About from "@/components/About";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import Testimonial from "@/components/Testimonial";
import rawContent from "@/data/content.json";
import type { SiteContent } from "@/data/type";

const content: SiteContent = rawContent;

export default function Home() {
  const {
    Header,
    Banner,
    About: AboutSection,
    Products: ProductsSection,
    Gallery: GallerySection,
    Testimonial: TestimonialSection,
    FAQ: FAQSection,
    Contact: ContactSection,
    Footer: FooterSection,
  } = content.Nocturne.sections;
 
  return (
    <div className="min-h-screen bg-[#120804] text-[#f5efe6]">
      <Navbar data={Header.variants.NocturneHeader1} />
      <main>
        <Hero data={Banner.variants.NocturneBanner1} />
        <About data={AboutSection.variants.NocturneAbout1} />
        <Products data={ProductsSection.variants.NocturneProducts1} />
        <Gallery data={GallerySection.variants.NocturneGallery1} />
        <Testimonial data={TestimonialSection.variants.NocturneTestimonial1} />
        <FAQ data={FAQSection.variants.NocturneFAQ1} />
        <Contact data={ContactSection.variants.NocturneContact1} />
      </main>
      <Footer data={FooterSection.variants.NocturneFooter1} />
    </div>
  );
}
