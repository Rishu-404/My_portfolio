import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Exploring } from "@/components/sections/Exploring";
import { Connect } from "@/components/sections/Connect";
import { Footer } from "@/components/sections/Footer";

const title = "Rishav Kumar — Web Developer, Data Analyst, AI Developer";
const description =
  "I build engaging web experiences, turn data into insights, and create AI-powered solutions. Projects, skills, and the journey of someone constantly evolving.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Exploring />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
