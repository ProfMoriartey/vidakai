import Intro from "~/components/site/Intro";
import Hero from "~/components/home/Hero";
import Clients from "~/components/home/Clients";
import About from "~/components/home/About";
import Services from "~/components/home/Services";
import Process from "~/components/home/Process";
import Work from "~/components/home/Work";
import Offer from "~/components/home/Offer";
import { getI18n } from "~/i18n/server";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const i18n = await getI18n(params);
  return (
    <>
      <Intro />
      <Hero />
      <Clients />
      <About i18n={i18n} />
      <Services i18n={i18n} />
      <Process i18n={i18n} />
      <Work i18n={i18n} />
      <Offer i18n={i18n} />
    </>
  );
}
