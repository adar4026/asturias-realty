import { Areas } from "@/components/Areas";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { Listings } from "@/components/Listings";
import { WhyAsturias } from "@/components/WhyAsturias";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyAsturias />
      <Areas />
      <Listings />
      <CTA />
    </>
  );
}
