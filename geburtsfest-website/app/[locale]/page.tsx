
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

const copy = {
  en: {
    heroWelcome: "WELCOME",
    heroTitle: "GeburtsFest",
    heroDescription:
      "A festival dedicated to pregnancy, birth and the postpartum journey.",
    heroAudience:
      "For families. For birth professionals. For anyone curious to explore birth from a new perspective.",
    nextConference: "NEXT CONFERENCE",
    learnMore: "LEARN MORE",
    heroTagline:
      "KNOWLEDGE · ENCOUNTER · NEW PERSPECTIVES",

    welcome: "Come as you are.",
    welcomeText:
      "Whether you are expecting a baby, already a parent, supporting families, working in birth care, or simply curious — you are welcome.",

    about: "How it began",
    story:
      "It began with encounters. GeburtsFest didn't begin with a business plan. It grew from personal experiences of pregnancy, birth and motherhood. From conversations, questions and the desire to bring together people who had something meaningful to contribute. One encounter led to another. And somewhere along the way, GeburtsFest was born.",

    founders:
      "Julie Franceschini & Laura Ospelt · Co-founders",

    values: "We believe in choice.",
    valuesText:
      "Home birth. Birth centre. Hospital. With a midwife. With a doula. With a partner. With medical support when wanted or needed. There is no single right way to give birth.",

    manifesto: "Our Manifesto",
    manifestoText:
      "Birth is more than a moment. A child is born. A mother is born. A family takes a new shape. We believe women deserve to understand their bodies, ask questions, be listened to, know their options, and make informed choices. We believe mothers were never meant to do this alone. GeburtsFest is our invitation to gather again — to question, listen and learn from one another.",

    program: "GeburtsFest 2026",
    programText:
      "Discover the talks, workshops and inspiring encounters from our 2026 gathering.",
    programButton: "Discover GF 2026",

    faq: "Frequently asked questions",
    contact: "Connect with us",
    send: "Write us an email",

    closing:
      "A place to gather. A place to question. A place to begin.",

    questions: [
      [
        "Who is it for?",
        "Expecting parents, mothers, fathers, birth professionals, people supporting families and anyone who is curious.",
      ],
      [
        "Can I come with my kids?",
        "Yes. Families and children are welcome. For our 2026 gathering, there was a garden and a dedicated play area. Please check the arrangements for each future event.",
      ],
      [
        "Will tickets be available at the door?",
        "For our 2026 event, tickets were available at the door, with TWINT or cash. Details for future events will be announced separately.",
      ],
      [
        "Will food and drinks be available?",
        "At the 2026 event, k0 Sourdough provided food and drinks, and water was available on site. Food options for future events will be announced separately.",
      ],
    ],
  },

  de: {
    heroWelcome: "WILLKOMMEN",
    heroTitle: "GeburtsFest",
    heroDescription:
      "Ein Festival rund um Schwangerschaft, Geburt und die Zeit nach der Geburt.",
    heroAudience:
      "Für Familien. Für Fachpersonen rund um die Geburt. Für alle, die Geburt aus einer neuen Perspektive entdecken möchten.",
    nextConference: "NÄCHSTE KONFERENZ",
    learnMore: "MEHR ERFAHREN",
    heroTagline:
      "WISSEN · BEGEGNUNG · NEUE PERSPEKTIVEN",

    welcome: "Komm, wie du bist.",
    welcomeText:
      "Ob du ein Kind erwartest, bereits Mutter oder Vater bist, Familien begleitest, in der Geburtshilfe arbeitest oder einfach neugierig bist – du bist willkommen.",

    about: "Wie alles begann",
    story:
      "Alles begann mit Begegnungen. GeburtsFest entstand nicht aus einem Businessplan, sondern aus persönlichen Erfahrungen mit Schwangerschaft, Geburt und Mutterschaft. Aus Gesprächen, Fragen und dem Wunsch, Menschen mit wertvollen Perspektiven zusammenzubringen. Eine Begegnung führte zur nächsten. Und irgendwann wurde GeburtsFest geboren.",

    founders:
      "Julie Franceschini & Laura Ospelt · Gründerinnen",

    values: "Wir glauben an Wahlfreiheit.",
    valuesText:
      "Hausgeburt. Geburtshaus. Krankenhaus. Mit Hebamme. Mit Doula. Mit Partner oder Partnerin. Mit medizinischer Unterstützung, wenn sie gewünscht oder notwendig ist. Es gibt nicht den einen richtigen Weg zu gebären.",

    manifesto: "Unser Manifest",
    manifestoText:
      "Geburt ist mehr als ein Moment. Ein Kind wird geboren. Eine Mutter wird geboren. Eine Familie verändert sich. Wir glauben, dass Frauen ihren Körper verstehen, Fragen stellen, gehört werden, ihre Möglichkeiten kennen und selbstbestimmte Entscheidungen treffen dürfen. Mütter sollten diesen Weg nicht allein gehen müssen. GeburtsFest lädt uns ein, wieder zusammenzukommen – Fragen zu stellen, zuzuhören und voneinander zu lernen.",

    program: "GeburtsFest 2026",
    programText:
      "Entdecke die Vorträge, Workshops und Begegnungen unseres GeburtsFestes 2026.",
    programButton: "GF 2026 entdecken",

    faq: "Häufige Fragen",
    contact: "Kontakt",
    send: "E-Mail schreiben",

    closing:
      "Ein Ort zum Zusammenkommen. Ein Ort für Fragen. Ein Ort für neue Anfänge.",

    questions: [
      [
        "Für wen ist GeburtsFest?",
        "Für werdende Eltern, Mütter, Väter, Geburtsbegleiter:innen, Fachpersonen und alle Neugierigen.",
      ],
      [
        "Kann ich meine Kinder mitbringen?",
        "Ja, Familien und Kinder sind willkommen. Beim Fest 2026 gab es einen Garten und einen Spielbereich. Bitte beachte die Informationen zur jeweiligen Veranstaltung.",
      ],
      [
        "Gibt es Tickets an der Tageskasse?",
        "Für die Veranstaltung 2026 waren Tickets an der Tageskasse mit TWINT oder Bargeld erhältlich. Informationen zu zukünftigen Veranstaltungen folgen.",
      ],
      [
        "Gibt es Essen und Getränke?",
        "Beim Fest 2026 gab es Essen und Getränke von k0 Sourdough sowie Wasser vor Ort. Über künftige Angebote informieren wir separat.",
      ],
    ],
  },
} as const;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "de" }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "de") {
    notFound();
  }

  const t = copy[locale];

  return (
    <main>
      {/* HOMEPAGE HERO */}

      <section id="home" className="gf-home-hero">
        <div className="gf-hero-image">
          <img
            src="/julyjoly_spiritual_birth_and_natural_birth_of_a_baby_blue_ton_5efce4ce-ce6a-434b-901c-02fb65de76e8_2 (1).png"
            alt="Mother holding her newborn baby"
            fetchPriority="high"
          />
        </div>

        <div className="gf-hero-content">
          <span className="gf-hero-welcome">
            {t.heroWelcome}
          </span>

          <h1>{t.heroTitle}</h1>

          <p className="gf-hero-description">
            {t.heroDescription}
          </p>

          <p className="gf-hero-audience">
            {t.heroAudience}
          </p>

          <div className="gf-hero-buttons">
            <Link
              className="gf-primary-button"
              href={`/${locale}/contact`}
            >
              {t.nextConference}
            </Link>

            <Link
              className="gf-secondary-button"
              href={`/${locale}/about`}
            >
              {t.learnMore}
            </Link>
          </div>

          <p className="gf-hero-tagline">
            {t.heroTagline}
          </p>
        </div>
      </section>

      {/* WELCOME SECTION */}

      <section className="section centered">
        <h2>{t.welcome}</h2>
        <p className="lead">{t.welcomeText}</p>
      </section>

      {/* FOUNDERS AND STORY */}

      <section id="about" className="section split">
        <div>
          <h2>{t.about}</h2>
          <p>{t.story}</p>
          <p className="signature">{t.founders}</p>

          <Link
            className="button"
            href={`/${locale}/about`}
          >
            {locale === "en"
              ? "Read our story"
              : "Unsere Geschichte lesen"}
          </Link>
        </div>

        <Image
          className="founders"
          src="/founders.jpg"
          width={850}
          height={1050}
          alt="The GeburtsFest co-founders with their children in the garden"
        />
      </section>

      {/* OUR VALUES */}

      <section className="blue centered section">
        <h2>{t.values}</h2>
        <p className="lead">{t.valuesText}</p>

        <p className="lead">
          {locale === "en"
            ? "Being informed, being heard, and being part of the decisions concerning your body and your baby."
            : "Informiert sein, gehört werden und bei Entscheidungen über den eigenen Körper und das eigene Kind mitbestimmen."}
        </p>
      </section>

      {/* MANIFESTO */}

      <section className="section centered manifesto">
        <h2>
          <Link href={`/${locale}/about`} style={{ color: "inherit", textDecoration: "none" }}>
            {t.manifesto}
          </Link>
        </h2>
        <p>{t.manifestoText}</p>
        <p className="closing-line">{t.closing}</p>
        <Link className="gf-primary-button" href={`/${locale}/about`} style={{ marginTop: 28 }}>
          {locale === "en" ? "READ OUR MANIFESTO" : "UNSER MANIFEST LESEN"}
        </Link>
      </section>

      {/* PREVIOUS EVENT */}

      <section
        id="program"
        className="section centered blue"
      >
        <h2>{t.program}</h2>
        <p className="lead">{t.programText}</p>

        <p className="note">
          {locale === "en"
            ? "29 August 2026 · Küefer-Martis-Huus, Ruggell, Liechtenstein"
            : "29. August 2026 · Küefer-Martis-Huus, Ruggell, Liechtenstein"}
        </p>

        <Link
          className="button"
          href={`/${locale}/geburtsfest-2026`}
        >
          {t.programButton}
        </Link>
      </section>

      {/* FAQ */}

      <section id="faq" className="section faq">
        <h2>{t.faq}</h2>

        {t.questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="section contact"
      >
        <div>
          <h2>{t.contact}</h2>
          <p>geburtsfest@gmail.com</p>
        </div>

        <div className="contact-panel">
          <p>
            {locale === "en"
              ? "Questions, ideas or collaboration? We would love to hear from you."
              : "Fragen, Ideen oder Interesse an einer Zusammenarbeit? Wir freuen uns über deine Nachricht."}
          </p>

          <a
            className="button"
            href="mailto:geburtsfest@gmail.com"
          >
            {t.send}
          </a>
        </div>
      </section>

      {/* HOMEPAGE DESIGN */}

      <style>{`
        .gf-home-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: 100%;
          max-width: none;
          min-height: 640px;
          padding: 0;
          margin: 0;
          gap: 0;
          background: #f7f8fa;
          overflow: hidden;
        }

        .gf-hero-image {
          position: relative;
          min-width: 0;
          min-height: 640px;
          overflow: hidden;
        }

        .gf-hero-image img {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          max-width: none;
          object-fit: cover;
          object-position: center;
          margin: 0;
          border-radius: 0;
        }

        .gf-hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 65px 8%;
          color: #293342;
          background: #f7f8fa;
        }

        .gf-hero-welcome {
          font-family: Arial, sans-serif;
          font-size: 14px;
          font-weight: 400;
          letter-spacing: 1.5px;
          margin-bottom: 22px;
        }

        .gf-hero-content h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(42px, 4.7vw, 82px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -1px;
          color: #293342;
          margin: 0 0 26px;
        }

        .gf-hero-description,
        .gf-hero-audience {
          font-family: Arial, sans-serif;
          font-size: clamp(16px, 1.25vw, 20px);
          font-weight: 400;
          line-height: 1.5;
          max-width: 530px;
          color: #303b4d;
          margin: 0;
        }

        .gf-hero-audience {
          margin-top: 24px;
        }

        .gf-hero-buttons {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 24px;
          margin-top: 42px;
        }

        .gf-primary-button,
        .gf-secondary-button {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-height: 52px;
          padding: 15px 26px;
          border: 1px solid #307fc2;
          border-radius: 50px;
          font-family: Arial, sans-serif;
          font-size: 14px;
          font-weight: 400;
          text-align: center;
          text-decoration: none;
          line-height: 1.4;
          transition: background 0.2s ease,
                      color 0.2s ease;
        }

        .gf-primary-button {
          background: #307fc2;
          color: #ffffff;
        }

        .gf-primary-button:hover {
          background: #2469a5;
          color: #ffffff;
        }

        .gf-secondary-button {
          background: transparent;
          color: #307fc2;
        }

        .gf-secondary-button:hover {
          background: #307fc2;
          color: #ffffff;
        }

        .gf-hero-tagline {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(12px, 1.05vw, 17px);
          letter-spacing: 1.5px;
          line-height: 1.6;
          color: #307fc2;
          margin: 34px 0 0;
        }

        @media (min-width: 1600px) {
          .gf-home-hero,
          .gf-hero-image {
            min-height: 760px;
          }
        }

        @media (max-width: 900px) {
          .gf-home-hero,
          .gf-hero-image {
            min-height: 550px;
          }

          .gf-hero-content {
            padding: 45px 6%;
          }

          .gf-hero-buttons {
            gap: 12px;
          }
        }

        @media (max-width: 700px) {
          .gf-home-hero {
            grid-template-columns: 1fr;
            min-height: 0;
          }

          .gf-hero-image {
            min-height: 0;
            aspect-ratio: 1 / 1;
          }

          .gf-hero-content {
            padding: 48px 7% 45px;
          }

          .gf-hero-content h1 {
            font-size: clamp(40px, 10vw, 58px);
          }

          .gf-hero-description,
          .gf-hero-audience {
            font-size: 16px;
          }

          .gf-hero-buttons {
            margin-top: 30px;
            gap: 14px;
          }

          .gf-primary-button,
          .gf-secondary-button {
            font-size: 12px;
            padding: 13px 20px;
          }

          .gf-hero-tagline {
            font-size: 12px;
            margin-top: 28px;
          }
        }
      `}</style>
    </main>
  );
}
