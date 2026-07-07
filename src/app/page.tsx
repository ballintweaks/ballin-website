import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Performance } from "@/components/sections/Performance";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { DiscordCTA } from "@/components/sections/DiscordCTA";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <WhyChooseUs />
      <Performance />
      <Reviews />
      <FAQ />
      <DiscordCTA />
      <Contact />
    </>
  );
}
