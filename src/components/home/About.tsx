import { Rise } from "~/components/motion/Rise";
import Statement from "./Statement";

/** What the studio is, in one statement and three short paragraphs. */
export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        About the studio
      </h2>
      <Statement
        label="Every site is designed for phones first, launched on your own domain, and looked after once it’s live."
        lines={[
          ["Every site is designed", { small: "for" }, "phones first,"],
          ["launched", { small: "on" }, "your own domain,", { small: "and" }],
          ["looked after once it’s live."],
        ]}
      />
      <div className="about-cols">
        <Rise as="p" className="mono about-label">
          About the studio
        </Rise>
        <Rise as="p" delay={80}>
          Vidakai Studio designs and builds websites and web apps for a wide range of businesses and organisations.
        </Rise>
        <Rise as="p" delay={160}>
          The work includes live sites for clients in Turkey and Finland, a catalogue used by buyers in 53+ countries, and
          demos for clinics.
        </Rise>
        <Rise as="p" delay={240}>
          Based in Bursa, Turkey, the studio works with clients locally and abroad. Projects are handled in Arabic, English
          or Turkish, and Arabic right-to-left sites are built properly from the start.
        </Rise>
      </div>
    </section>
  );
}
