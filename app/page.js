import Hero from "@/components/Hero";
import ServiceSection from "@/components/ImageText";
import Newsletter from "@/components/Newsletter";
import SkipAllowed from "@/components/SkipAllowed";
import Testimonials from "@/components/Testimonials";
import WhichIsRight from "@/components/WhichIsRight";

export default function Home() {
  return (
    <>
      <Hero />

      <ServiceSection
        titleStart="Our Waste"
        titleAccent="Removal Services"
        description="We offer a wide range of skip sizes to suit your needs, whether you're clearing out your home or managing a large construction project."
        bullets={[
          'Same day delivery available',
          'All skip sizes available',
          'Competitive prices guaranteed',
          'Licensed and insured',
        ]}
        ctaLabel="Learn More"
        ctaHref="/skip-hire"
        imageSrc="https://static.wixstatic.com/media/d29b15_557fa6fed6a14428aa08288421ee285f~mv2.jpg/v1/fill/w_480,h_484,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/d29b15_557fa6fed6a14428aa08288421ee285f~mv2.jpg"
        imageAlt="Skip Hire Service"
        imageFirst={false}
      />

      <ServiceSection
        titleStart="Hassle-Free"
        titleAccent="Junk Removal"
        description="Our team comes to your location, loads the junk and takes it away. No lifting required from you."
        bullets={[
          'House clearances',
          'Furniture removal',
          'Same-day collection available',
        ]}
        ctaLabel="Book Collection"
        ctaHref="/junk-removal"
        imageSrc="https://static.wixstatic.com/media/d29b15_bf257867cb334cc2b3063bd0df535645~mv2.webp/v1/fill/w_480,h_484,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/d29b15_bf257867cb334cc2b3063bd0df535645~mv2.webp"
        imageAlt="Junk Removal Service"
        imageFirst={true}
        marginTop = "20"
      />
      <SkipAllowed />
      <Testimonials />
      <WhichIsRight />
      <Newsletter />
    </>
  );
}