
import Link from "next/link";
import { notFound } from "next/navigation";

const videos = [
  {
    id: "xu9F17W83Tc",
    speaker: "Natalie Schunko",
    titleEn: "Traditional Midwifery",
    titleDe: "Traditionelle Hebammenkunst",
  },
];

const schedule = [
  {
    time: "10:00 - 12:00",
    title: "Workshop: Nurturing the mother",
    titleDe: "Workshop: Die genährte Mama",
    speakers: [
      { name: "Laura Ospelt", anchor: "laura-ospelt" },
      { name: "Lisa Allmayer", anchor: "lisa-allmayer" },
      { name: "Natalie Frick", anchor: "natalie-frick" },
    ],
    description:
      "A two-hour interactive workshop exploring how to nourish and support women through pregnancy, birth and postpartum — through doula care, nutrition, herbal wisdom, community and practical support.",
    descriptionDe:
      "Ein zweistündiger interaktiver Workshop darüber, wie Frauen während Schwangerschaft, Geburt und Wochenbett durch Doula-Begleitung, Ernährung, Kräuterwissen, Gemeinschaft und praktische Unterstützung genährt und begleitet werden können.",
    image: "/workshop.png",
    imagePosition: "center center",
    canvaImage: true,
  },
  {
    time: "14:00 - 14:45",
    title: "Traditional Midwifery",
    titleDe: "Traditionelle Hebammenkunst",
    speakers: [
      { name: "Natalie Schunko", anchor: "natalie-schunko" },
    ],
    description:
      "An exploration of traditional midwifery, weaving together ancestral knowledge, natural approaches and the wisdom of the female body to support women through pregnancy, birth and postpartum.",
    descriptionDe:
      "Eine Erkundung der traditionellen Hebammenkunst, die überliefertes Wissen, natürliche Ansätze und die Weisheit des weiblichen Körpers miteinander verbindet, um Frauen während Schwangerschaft, Geburt und Wochenbett zu unterstützen.",
    image: "/nathalie-schunko.png",
    imagePosition: "center center",
    canvaImage: true,
  },
  {
    time: "15:00 - 15:45",
    title: "The First Room",
    titleDe: "The First Room",
    speakers: [
      { name: "Monja Kroetz", anchor: "monja-kroetz" },
    ],
    description:
      "An exploration of how the spaces in which we give birth influence our experience, and how architecture, natural materials and thoughtful design can create healthier, more supportive environments for mothers, babies and future generations.",
    descriptionDe:
      "Eine Untersuchung darüber, wie die Räume, in denen wir gebären, unser Geburtserlebnis beeinflussen und wie Architektur, natürliche Materialien und durchdachte Gestaltung gesündere und unterstützende Umgebungen für Mütter, Babys und zukünftige Generationen schaffen können.",
    image: "/monja-kroetz.jpeg",
    imagePosition: "center 30%",
    canvaImage: false,
  },
  {
    time: "16:00 - 16:45",
    title: "The karmic connection between Parents and Child",
    titleDe: "Karmische Verbindung zwischen Kind und Eltern",
    speakers: [
      { name: "Christian Reuter", anchor: "christian-reuter" },
    ],
    description:
      "An exploration of how unconscious fears, beliefs and karmic patterns can be passed through generations, and how greater awareness may help parents recognise and release these patterns to give their children greater freedom.",
    descriptionDe:
      "Eine Untersuchung darüber, wie unbewusste Ängste, Glaubenssätze und karmische Muster über Generationen weitergegeben werden können und wie ein größeres Bewusstsein Eltern helfen kann, diese Muster zu erkennen und loszulassen, um ihren Kindern mehr Freiheit zu geben.",
    image: "/christian-reuter.webp",
    imagePosition: "center center",
    canvaImage: false,
  },
];

export default async function GeburtsFest2026Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "de") {
    notFound();
  }

  const isGerman = locale === "de";

  return (
    <main className="gf2026-page">

      {/* CONFERENCE RECORDINGS */}

      <section className="gf2026-recordings">

        <span className="gf2026-eyebrow">
          {isGerman ? "EIN RÜCKBLICK" : "LOOKING BACK"}
        </span>

        <h1>GeburtsFest 2026</h1>

        <p className="gf2026-event-details">
          {isGerman
            ? "29. August 2026"
            : "29 August 2026"}
          {" · "}
          Küefer-Martis-Huus, Ruggell, Liechtenstein
        </p>

        <div className="gf2026-video-list">
          {videos.map((video) => (
            <article
              key={video.id}
              className="gf2026-video"
            >
              <h2>
                {isGerman
                  ? video.titleDe
                  : video.titleEn}
              </h2>

              <p className="gf2026-video-speaker">
                {isGerman
                  ? `Vortrag mit ${video.speaker}`
                  : `A talk with ${video.speaker}`}
              </p>

              <div className="gf2026-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  title={
                    isGerman
                      ? video.titleDe
                      : video.titleEn
                  }
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <a
                className="gf2026-outline-button"
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isGerman
                  ? "Auf YouTube ansehen"
                  : "Watch on YouTube"}
              </a>
            </article>
          ))}
        </div>

        <a
          href="#programme"
          className="gf2026-programme-link"
        >
          {isGerman
            ? "Das Programm 2026 entdecken"
            : "Explore the 2026 programme"}
          {" ↓"}
        </a>

      </section>

      {/* ORIGINAL PROGRAMME */}

      <section
        id="programme"
        className="section gf2026-programme"
      >
        <h2 className="gf2026-programme-title">
          {isGerman
            ? "Das Programm 2026"
            : "The 2026 Programme"}
        </h2>

        {schedule.map((item) => (
          <article
            key={item.time}
            className="program-entry"
            style={{
              display: "grid",
              gridTemplateColumns:
                "minmax(120px, 0.7fr) minmax(0, 2fr) minmax(150px, 0.7fr)",
              gap: 32,
              alignItems: "center",
              padding: "45px 0",
              borderBottom: "1px solid #c7e3f0",
            }}
          >
            <div
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "clamp(20px, 2vw, 30px)",
                alignSelf: "start",
              }}
            >
              {item.time}
            </div>

            <div>
              <h3
                style={{
                  fontFamily: "Georgia, serif",
                  fontWeight: "normal",
                  fontSize: "clamp(28px, 3vw, 42px)",
                  lineHeight: 1.2,
                  margin: "0 0 18px",
                }}
              >
                {isGerman
                  ? item.titleDe
                  : item.title}
              </h3>

              <p className="gf2026-speaker-links">
                {item.speakers.map((speaker, index) => (
                  <span key={speaker.anchor}>
                    {index > 0 && ", "}
                    <Link
                      href={`/${locale}/geburtsfest-2026-speakers#${speaker.anchor}`}
                    >
                      {speaker.name}
                    </Link>
                  </span>
                ))}
              </p>

              <p style={{ margin: 0, lineHeight: 1.55 }}>
                {isGerman
                  ? item.descriptionDe
                  : item.description}
              </p>
            </div>

            <Link
              href={`/${locale}/geburtsfest-2026-speakers#${item.speakers[0].anchor}`}
              className="program-photo-frame"
              aria-label={item.speakers[0].name}
              style={{
                display: "block",
                width: 200,
                height: 200,
                borderRadius: "50%",
                overflow: "hidden",
                position: "relative",
                marginLeft: "auto",
                flexShrink: 0,
              }}
            >
              <img
                src={item.image}
                alt={item.speakers
                  .map((speaker) => speaker.name)
                  .join(", ")}
                style={{
                  position: "absolute",
                  width: item.canvaImage ? "275%" : "100%",
                  height: item.canvaImage ? "275%" : "100%",
                  maxWidth: "none",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  objectFit: "cover",
                  objectPosition: item.imagePosition,
                }}
              />
            </Link>
          </article>
        ))}
      </section>

      {/* LOOKING BACK AND LOOKING FORWARD */}

      <section
        className="section blue"
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 70,
        }}
      >
        <div>
          <h2 style={{ fontSize: 34 }}>
            {isGerman
              ? "Ein Tag der Begegnung"
              : "A Day of Connection"}
          </h2>

          <p>
            {isGerman
              ? "Ein Tag voller Workshops, inspirierender Vorträge, offener Gespräche und neuer Perspektiven rund um Schwangerschaft, Geburt und Wochenbett."
              : "A day of workshops, inspiring talks, open conversations and new perspectives on pregnancy, birth and the postpartum journey."}
          </p>

          <Link
            className="gf2026-outline-button"
            href={`/${locale}/geburtsfest-2026-speakers`}
          >
            {isGerman
              ? "Unsere Referent:innen"
              : "Meet our speakers"}
          </Link>
        </div>

        <div>
          <h2 style={{ fontSize: 34 }}>
            {isGerman
              ? "Die nächste Konferenz"
              : "The Next Conference"}
          </h2>

          <p>
            {isGerman
              ? "GeburtsFest geht weiter. Weitere Informationen zu unserer nächsten Konferenz folgen."
              : "GeburtsFest continues. More information about our next conference will be announced soon."}
          </p>

          <Link
            className="gf2026-outline-button"
            href={`/${locale}/contact`}
          >
            {isGerman
              ? "Kontakt aufnehmen"
              : "Get in touch"}
          </Link>
        </div>
      </section>

      <style>{`
        .gf2026-page {
          color: #303b4d;
        }

        .gf2026-recordings {
          width: 100%;
          max-width: none;
          box-sizing: border-box;
          padding: 65px 6% 60px;
          background: #eaf6fc;
          text-align: center;
        }

        .gf2026-eyebrow {
          display: block;
          font-size: 13px;
          letter-spacing: 3px;
          color: #3389d3;
          margin-bottom: 18px;
        }

        .gf2026-recordings h1 {
          font-family: Georgia, serif;
          font-weight: normal;
          font-size: clamp(42px, 6vw, 76px);
          line-height: 1.15;
          margin: 0 0 20px;
          color: #303b4d;
        }

        .gf2026-event-details {
          font-size: 16px;
          line-height: 1.6;
          margin: 0 0 45px;
        }

        .gf2026-video-list {
          display: grid;
          gap: 65px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .gf2026-video h2 {
          font-family: Georgia, serif;
          font-size: clamp(28px, 3.5vw, 46px);
          font-weight: normal;
          line-height: 1.2;
          margin: 0 0 12px;
        }

        .gf2026-video-speaker {
          color: #3389d3;
          font-size: 18px;
          margin: 0 0 25px;
        }

        .gf2026-video-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #000;
          overflow: hidden;
          margin: 0 auto;
        }

        .gf2026-video-frame iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }

        .gf2026-outline-button {
          display: inline-block;
          padding: 13px 27px;
          margin-top: 24px;
          border: 1px solid #3389d3;
          border-radius: 50px;
          color: #3389d3;
          background: transparent;
          font-size: 15px;
          text-decoration: none;
          transition: background 0.2s ease,
                      color 0.2s ease;
        }

        .gf2026-outline-button:hover {
          background: #3389d3;
          color: #fff;
        }

        .gf2026-programme-link {
          display: inline-block;
          margin-top: 40px;
          color: #3389d3;
          text-decoration: none;
          font-size: 15px;
        }

        .gf2026-programme-link:hover {
          text-decoration: underline;
        }

        .gf2026-programme {
          scroll-margin-top: 30px;
        }

        .gf2026-programme-title {
          font-family: Georgia, serif;
          font-weight: normal;
          font-size: clamp(38px, 5vw, 65px);
          margin: 0 0 40px;
        }

        .gf2026-speaker-links {
          color: #3389d3;
          margin: 0 0 12px;
        }

        .gf2026-speaker-links a {
          color: #3389d3;
          text-decoration: none;
        }

        .gf2026-speaker-links a:hover {
          text-decoration: underline;
        }

        .program-photo-frame {
          transition: opacity 0.2s ease;
        }

        .program-photo-frame:hover {
          opacity: 0.85;
        }

        @media (max-width: 700px) {
          .gf2026-recordings {
            padding: 45px 5%;
          }

          .gf2026-event-details {
            font-size: 14px;
            margin-bottom: 30px;
          }

          .gf2026-video-speaker {
            font-size: 16px;
          }

          .program-entry {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }

          .program-photo-frame {
            margin: 10px auto 0 !important;
            width: 180px !important;
            height: 180px !important;
          }
        }
      `}</style>
    </main>
  );
}
