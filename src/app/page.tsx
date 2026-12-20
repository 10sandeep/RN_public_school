import { About } from "@/components/About";
import { Academics } from "@/components/Academics";
import { Admission } from "@/components/Admission";
import { Courses } from "@/components/Courses";
import { Facilities } from "@/components/Facilities";
import { EnquiryModal } from "@/components/EnquiryModal";
import { Faculty } from "@/components/Faculty";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import { NoticeTicker } from "@/components/NoticeTicker";
import { Notices } from "@/components/Notices";
import { Stats } from "@/components/Stats";
import { notices, school } from "@/content/school";
import { siteUrl } from "@/lib/site";

/** Tells Google this page is about a school. Only confirmed facts. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "School",
  name: school.name,
  alternateName: school.nameHindi,
  description: `School and nursery in Patna, Bihar. ${school.classes}.`,
  url: siteUrl,
  image: new URL("/images/hero-students.jpg", siteUrl).toString(),
  hasMap: school.mapUrl,
  areaServed: { "@type": "City", name: "Patna" },
  ...(school.phone && { telephone: school.phone }),
  ...(school.email && { email: school.email }),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Boring Road",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <NoticeTicker notices={notices} />
        <About />
        <Stats />
        <Facilities />
        <Academics />
        <Courses />
        <Faculty />
        <Notices />
        <Gallery />
        <Admission />
      </main>
      <Footer />
      <ScrollAnimations />
      <EnquiryModal
        schoolName={school.name}
        phone={school.phone}
        whatsapp={school.whatsapp}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
