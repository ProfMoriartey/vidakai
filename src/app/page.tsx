import Intro from "~/components/site/Intro";
import Hero from "~/components/home/Hero";
import Clients from "~/components/home/Clients";
import About from "~/components/home/About";
import Process from "~/components/home/Process";
import Work from "~/components/home/Work";
import Offer from "~/components/home/Offer";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <Clients />
      <About />
      <Process />
      <Work />
      <Offer />
    </>
  );
}
