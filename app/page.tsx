import { getPortfolioData } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const data = getPortfolioData();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.personal.name,
    jobTitle: data.personal.title,
    description: data.personal.about,
    url: data.socials.portfolio,
    email: data.personal.email,
    telephone: data.personal.phone,
    image: data.socials.portfolio + data.personal.profileImage,
    address: {
      "@type": "PostalAddress",
      addressLocality: data.personal.location
    },
    sameAs: [
      data.socials.github,
      data.socials.linkedin,
      data.socials.leetcode
    ].filter(Boolean),
    alumniOf: data.education?.map(edu => ({
      "@type": "CollegeOrUniversity",
      name: edu.institution
    })),
    worksFor: data.experience?.map(exp => ({
      "@type": "Organization",
      name: exp.company
    }))
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${data.personal.name} - ${data.personal.title}`,
    url: data.socials.portfolio,
    description: data.personal.about,
    author: {
      "@type": "Person",
      name: data.personal.name
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Navbar personal={data.personal} />
      <main>
        <Hero personal={data.personal} socials={data.socials} />
        <About personal={data.personal} stats={data.stats} expertise={data.expertise}/>
        <Skills skills={data.skills} />
        <Experience experience={data.experience} />
        <Projects projects={data.projects} socials={data.socials} />
        <Contact personal={data.personal} socials={data.socials} />
      </main>
      <Footer personal={data.personal} socials={data.socials} />
    </>
  );
}
