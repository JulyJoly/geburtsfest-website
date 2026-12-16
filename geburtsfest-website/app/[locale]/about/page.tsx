
import Image from "next/image";
import { notFound } from "next/navigation";

const content = {
  en: {
    manifesto: "Our Manifesto",
    storyTitle: "How it began",
    choiceTitle: "We believe in choice.",
    story: [
      "It began with encounters.",
      "GeburtsFest didn't begin with a business plan.",
      "It grew from personal experiences of pregnancy, birth and motherhood.",
      "From conversations, questions and the desire to bring together people who had something meaningful to contribute.",
      "One encounter led to another.",
      "And somewhere along the way, GeburtsFest was born.",
    ],
    founders: "Julie Franceschini & Laura Ospelt",
    foundersRole: "Co-founders",
    manifestoLines: [
      "Birth belongs to all of us.",
      "Birth is more than a moment.",
      "More than a medical event.",
      "More than the arrival of a child.",
      "It is a beginning.",
      "A child is born.",
      "A mother is born.",
      "A family takes a new shape.",
      "And what happens around this beginning matters.",
      "We believe women deserve to understand their bodies.",
      "To ask questions.",
      "To be listened to.",
      "To know their options.",
      "To make informed choices.",
      "We believe mothers were never meant to do this alone.",
      "To learn from one another.",
      "To remember that pregnancy, birth and the time after deserve our attention, our curiosity and our care.",
      "Because the way we welcome a child into this world matters.",
      "The way we care for a mother matters.",
      "The way we support a family matters.",
      "And perhaps, by changing the way we speak about birth, we can begin to change the way we experience it.",
      "This is GeburtsFest.",
      "A place to gather.",
      "A place to question.",
      "A place to remember.",
      "A place to begin.",
      "Birth belongs to all of us.",
    ],
    choiceLines: [
      "Home birth. Birth centre. Hospital.",
      "With a midwife. With a doula. With a partner. With medical support when wanted or needed.",
      "There is no single right way to give birth.",
      "We want to make different perspectives visible, create space for questions and make information accessible.",
      "Because ultimately, it isn't about telling someone where or how to give birth.",
      "It is about being informed, being heard and being part of the decisions concerning your own body and your baby.",
    ],
  },
  de: {
    manifesto: "Unser Manifest",
    storyTitle: "Wie alles begann",
    choiceTitle: "Wir glauben an Wahlfreiheit.",
    story: [
      "Alles begann mit Begegnungen.",
      "GeburtsFest entstand nicht aus einem Businessplan.",
      "Es wuchs aus persönlichen Erfahrungen mit Schwangerschaft, Geburt und Mutterschaft.",
      "Aus Gesprächen, Fragen und dem Wunsch, Menschen mit wertvollen Perspektiven zusammenzubringen.",
      "Eine Begegnung führte zur nächsten.",
      "Und irgendwann wurde GeburtsFest geboren.",
    ],
    founders: "Julie Franceschini & Laura Ospelt",
    foundersRole: "Gründerinnen",
    manifestoLines: [
      "Geburt geht uns alle an.",
      "Geburt ist mehr als ein Moment.",
      "Mehr als ein medizinisches Ereignis.",
      "Mehr als die Ankunft eines Kindes.",
      "Sie ist ein Anfang.",
      "Ein Kind wird geboren.",
      "Eine Mutter wird geboren.",
      "Eine Familie verändert sich.",
      "Und was rund um diesen Anfang geschieht, ist wichtig.",
      "Wir glauben, dass Frauen ihren Körper verstehen dürfen.",
      "Fragen stellen dürfen.",
      "Gehört werden dürfen.",
      "Ihre Möglichkeiten kennen dürfen.",
      "Und selbstbestimmte Entscheidungen treffen dürfen.",
      "Wir glauben, dass Mütter diesen Weg nicht allein gehen sollten.",
      "Dass wir voneinander lernen können.",
      "Dass Schwangerschaft, Geburt und die Zeit danach unsere Aufmerksamkeit, Neugier und Fürsorge verdienen.",
      "Denn wie wir ein Kind auf dieser Welt willkommen heissen, ist wichtig.",
      "Wie wir für eine Mutter sorgen, ist wichtig.",
      "Wie wir eine Familie unterstützen, ist wichtig.",
      "Und vielleicht können wir durch eine Veränderung unserer Gespräche über Geburt auch verändern, wie wir Geburt erleben.",
      "Das ist GeburtsFest.",
      "Ein Ort der Begegnung.",
      "Ein Ort für Fragen.",
      "Ein Ort, um uns zu erinnern.",
      "Ein Ort für neue Anfänge.",
      "Geburt geht uns alle an.",
    ],
    choiceLines: [
      "Hausgeburt. Geburtshaus. Krankenhaus.",
      "Mit einer Hebamme. Mit einer Doula. Mit Partner oder Partnerin. Mit medizinischer Unterstützung, wenn sie gewünscht oder notwendig ist.",
      "Es gibt nicht den einen richtigen Weg zu gebären.",
      "Wir möchten unterschiedliche Perspektiven sichtbar machen, Raum für Fragen schaffen und Wissen zugänglich machen.",
      "Denn letztlich geht es nicht darum, jemandem vorzuschreiben, wo oder wie eine Geburt stattfinden soll.",
      "Es geht darum, informiert zu sein, gehört zu werden und bei Entscheidungen über den eigenen Körper und das eigene Kind mitzubestimmen.",
    ],
  },
} as const;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "de" }];
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "de") {
    notFound();
  }

  const t = content[locale];

  return (
    <main>

      {/* OUR MANIFESTO */}

      <section
        id="manifesto"
        className="section centered manifesto gf-about-manifesto"
      >
        <h1>{t.manifesto}</h1>

        <div className="gf-manifesto-text">
          {t.manifestoLines.map((line, index) => (
            <p
              key={index}
              className={
                index === t.manifestoLines.length - 1
                  ? "gf-manifesto-closing"
                  : ""
              }
            >
              {line}
            </p>
          ))}
        </div>

        <div className="gf-manifesto-logo">
          <Image
            src="/logo.webp"
            alt="GeburtsFest logo"
            width={120}
            height={120}
            style={{
              display: "block",
              width: "120px",
              maxWidth: "100%",
              height: "auto",
              margin: "0 auto",
            }}
          />
        </div>
      </section>

      {/* OUR STORY */}

      <section className="section split blue">
        <div>
          <h2>{t.storyTitle}</h2>

          {t.story.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <p className="signature">
            <strong>{t.founders}</strong>
            <span style={{ display: "block" }}>
              {t.foundersRole}
            </span>
          </p>
        </div>

        <Image
          className="founders"
          src="/founders.jpg"
          alt="Julie Franceschini and Laura Ospelt with their children"
          width={850}
          height={1050}
          style={{
            width: "100%",
            height: "auto",
            objectFit: "cover",
          }}
        />
      </section>

      {/* OUR VALUES */}

      <section className="section centered">
        <h2>{t.choiceTitle}</h2>

        <div
          style={{
            maxWidth: "800px",
            margin: "40px auto 0",
          }}
        >
          {t.choiceLines.map((line, index) => (
            <p
              key={index}
              className="lead"
              style={{ marginBottom: "24px" }}
            >
              {line}
            </p>
          ))}
        </div>
      </section>

      {/* MANIFESTO DESIGN */}

      <style>{`
        .gf-about-manifesto {
          display: block;
          text-align: center;
          background: #f7f8fa;
          color: #303b4d;
          padding: 85px 7%;
          scroll-margin-top: 30px;
        }

        .gf-about-manifesto h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(42px, 5vw, 76px);
          font-weight: normal;
          line-height: 1.15;
          color: #303b4d;
          margin: 0 0 55px;
          text-align: center;
        }

        .gf-manifesto-text {
          display: block;
          width: 100%;
          max-width: 850px;
          margin: 0 auto;
          text-align: center;
        }

        .gf-manifesto-text p {
          font-size: 18px;
          font-weight: normal;
          line-height: 1.7;
          margin: 0 auto 12px;
          text-align: center;
          color: #303b4d;
        }

        .gf-manifesto-text p:nth-child(5),
        .gf-manifesto-text p:nth-child(9),
        .gf-manifesto-text p:nth-child(14),
        .gf-manifesto-text p:nth-child(17),
        .gf-manifesto-text p:nth-child(21) {
          margin-bottom: 32px;
        }

        .gf-manifesto-text p.gf-manifesto-closing {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 3vw, 34px);
          line-height: 1.4;
          margin-top: 45px;
          margin-bottom: 0;
        }

        .gf-manifesto-logo {
          display: block;
          width: 120px;
          margin: 45px auto 0;
          mix-blend-mode: multiply;
        }

        @media (max-width: 700px) {
          .gf-about-manifesto {
            padding: 55px 7%;
          }

          .gf-about-manifesto h1 {
            font-size: 42px;
            margin-bottom: 35px;
          }

          .gf-manifesto-text p {
            font-size: 16px;
            line-height: 1.7;
          }

          .gf-manifesto-logo {
            margin-top: 35px;
          }
        }
      `}</style>
    </main>
  );
}
