import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Problems } from "@/components/sections/problems";
import { Capabilities } from "@/components/sections/capabilities";
import { Process } from "@/components/sections/process";
import { Proof } from "@/components/sections/proof";
import { About } from "@/components/sections/about";
import { FinalCta } from "@/components/sections/final-cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <Problems />
        <Capabilities />
        <Process />
        <Proof />
        <About />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
