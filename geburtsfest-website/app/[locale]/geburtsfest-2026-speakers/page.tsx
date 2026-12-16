
import { Fragment } from "react";
import { notFound } from "next/navigation";

type Speaker = {
  name: string;
  role: string;
  image: string;
  website?: string;
  instagram?: string[];
  logo?: string;
  video?: {
    id: string;
    titleEn: string;
    titleDe: string;
  };
  paragraphs: string[];
};

const speakers: Speaker[] = [
  {
    name: "Natalie Schunko",
    role: "MIDWIFE",
    image: "/natalie-schunko.jpg",
    website: "https://hebamme-natalie.li/ueber-mich/",
    instagram: ["partnernatalie"],
    logo: "/natalie-schunko-logo.png",
    video: {
      id: "xu9F17W83Tc",
      titleEn: "Traditional Midwifery",
      titleDe: "Traditionelle Hebammenkunst"
    },
    paragraphs: [
      "I’m Natalie.",
      "A midwife by passion, with a deep connection to nature.",
      "My heart lies in providing holistic and continuous care throughout pregnancy, home birth and the postpartum period. Working alongside midwives in Latin America has deeply shaped me and allowed me to connect with the roots of midwifery.",
      "It is important to me that the families I support feel understood, safe and cared for. I combine the knowledge from my medical training with naturopathy and practical experience to offer the best possible support.",
      "Above all, I want to strengthen expectant mothers’ trust in themselves and in their own strength, and accompany them on their journey towards a self-determined and empowering birth experience."
    ]
  },
  {
    name: "Monja Kroetz",
    role: "ARCHITECT",
    image: "/monja-kroetz.jpeg",
    website: "https://geburtskultur.com/de",
    instagram: ["ig_geburtskultur_az"],
    logo: "/geburtskultur-logo.png",
    paragraphs: [
      "I am an architect with a passion for the salutogenic potential of ecological building. I am fascinated by the ways in which spaces can influence health and well-being.",
      "Through hands-on construction work and craftsmanship using remarkable natural materials such as wood, reed, lime, ceramics, and especially clay, I developed a deep appreciation for their unique qualities and their positive impact on people and places.",
      "Today, I am part of IG Geburtskultur, an initiative of professionals from diverse disciplines working in the field of childbirth. Together, we are committed to fostering a mindful, contemporary, and self-determined birth culture. We are developing safe and nurturing environments for birth and creating new choices for families through the establishment of birth centres."
    ]
  },
  {
    name: "Christian Reuter",
    role: "GERMAN NEW MEDICINE & AURA SURGERY PRACTITIONER",
    image: "/christian-reuter.webp",
    website: "https://www.sport-praxis.fit/en/",
    logo: "/stratos-logo.png",
    paragraphs: [
      "Alongside my scientific education (M.Sc. in Food and Biotechnology), I have spent many years exploring a wide range of complementary and spiritual approaches. These include micronutrient therapy, amazinGRACE Master Healing, aura surgery and German New Medicine.",
      "At the heart of my work is the question of how deeply unconscious patterns shape our lives. I am fascinated by the fears, beliefs and karmic patterns that we often unconsciously inherit from our own life experiences and those of our ancestors — and how we may, in turn, pass them on to the next generation.",
      "I believe that a deeper understanding of these connections can open new pathways to recognizing and releasing old patterns, allowing future generations to grow with greater freedom."
    ]
  },
  {
    name: "Laura Ospelt",
    role: "DOULA",
    image: "/lauraospelt.jpeg",
    instagram: ["l_aura", "lebenskraft.li"],
    paragraphs: [
      "For me, becoming a mother is not an event, but a transition — one of the greatest transitions we experience in life. You enter it as a woman. You emerge as a mother. And in between lie entire worlds.",
      "I hold space for you through these worlds: with knowledge, with trust in the physiological process of birth — and with the deep belief that every woman has the right to take responsibility for her own birth.",
      "It is especially important to me that women are able to make informed, self-determined choices — and that during this vulnerable yet powerful time, they are nourished: in body, heart and soul.",
      "Because a nourished mother carries her strength forward — into her family and into the world."
    ]
  },
  {
    name: "Lisa Allmayer",
    role: "BIRTH KEEPER",
    image: "/lisamayer.jpeg",
    instagram: ["cosmic_light_dancer"],
    paragraphs: [
      "A birthkeeper by conviction – with deep trust in the female body and in the wisdom of nature.",
      "I have given birth to two children in freebirth. These experiences showed me how wide the range of normal truly is – and what can unfold when a birth is left undisturbed and a woman trusts her body.",
      "Ever since, it has been my heart's work to accompany women on their own unique path through pregnancy, birth and the postpartum time – at home, in hospital, or entirely outside the system. Without an agenda, but with time, sensitivity and an open heart.",
      "You enter as a woman. You emerge as a mother. Between the two lie worlds.",
      "It matters deeply to me that women decide informed and self-determined – and that they are nourished during this vulnerable, powerful time: in body, heart and soul."
    ]
  },
  {
    name: "Natalie Frick",
    role: "MOTHER",
    image: "/nathaliefrickgood.png",
    paragraphs: [
      "I am a mother of three, and the topic of birth fascinated me long before I had children of my own. Once I began exploring it more deeply, I knew early on that if I ever had children, I wanted to follow a conscious and natural path.",
      "After three pregnancies, births and breastfeeding journeys — and through supporting other women — I have experienced how positively a natural and conscious approach can impact both mother and baby.",
      "The potential is immense.",
      "I love supporting expectant and new mothers and sharing the knowledge and experience I have gained along the way."
    ]
  }
];

function InstagramIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="6"
      />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="18"
        cy="6"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default async function Speakers2026Page({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "de") {
    notFound();
  }

  return (
    <main className="speakers-page">
      {speakers.map((speaker, index) => (
        <Fragment key={speaker.name}>

          <section
            id={speaker.name.toLowerCase().replace(/\s+/g, "-")}
            className={`speaker-section ${
              index % 2 ? "reverse" : ""
            }`}
          >
            <div className="speaker-image">
              <img
                src={speaker.image}
                alt={speaker.name}
              />
            </div>

            <div className="speaker-content">
              <h1>{speaker.name}</h1>
              <h2>{speaker.role}</h2>

              {speaker.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}

              {/* WEBSITE, INSTAGRAM AND LOGO */}

              {(speaker.website ||
                speaker.instagram?.length ||
                speaker.logo) && (
                <div className="speaker-links">

                  {speaker.website && (
                    <a
                      href={speaker.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="speaker-website-button"
                    >
                      WEBSITE
                    </a>
                  )}

                  {speaker.instagram?.map((username) => (
                    <a
                      key={username}
                      href={`https://www.instagram.com/${username}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="speaker-instagram"
                      aria-label={`${speaker.name} Instagram: @${username}`}
                      title={`@${username}`}
                    >
                      <InstagramIcon />

                      {!speaker.website && (
                        <span className="instagram-username">
                          @{username}
                        </span>
                      )}
                    </a>
                  ))}

                  {speaker.logo && (
                    <div className="speaker-logo-container">
                      {speaker.website ? (
                        <a
                          href={speaker.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${speaker.name} website`}
                        >
                          <img
                            src={speaker.logo}
                            alt={`${speaker.name} professional logo`}
                            className="speaker-logo"
                          />
                        </a>
                      ) : (
                        <img
                          src={speaker.logo}
                          alt={`${speaker.name} professional logo`}
                          className="speaker-logo"
                        />
                      )}
                    </div>
                  )}

                </div>
              )}

            </div>
          </section>

          {/* CONFERENCE VIDEO */}

          {speaker.video && (
            <section className="speaker-video-section">

              <span className="video-eyebrow">
                GEBURTSFEST 2026
              </span>

              <h2>
                {locale === "de"
                  ? speaker.video.titleDe
                  : speaker.video.titleEn}
              </h2>

              <p className="video-subtitle">
                {locale === "de"
                  ? `Vortrag mit ${speaker.name}`
                  : `A talk with ${speaker.name}`}
              </p>

              <div className="speaker-video-container">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${speaker.video.id}`}
                  title={
                    locale === "de"
                      ? speaker.video.titleDe
                      : speaker.video.titleEn
                  }
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <a
                className="youtube-link"
                href={`https://www.youtube.com/watch?v=${speaker.video.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {locale === "de"
                  ? "Auf YouTube ansehen"
                  : "Watch on YouTube"}
              </a>

            </section>
          )}

        </Fragment>
      ))}

      <style>{`
        .speakers-page {
          color: #303b4d;
          background: #f8fafc;
        }

        .speaker-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 650px;
          background: #f8fafc;
          scroll-margin-top: 30px;
        }

        .speaker-section.reverse {
          background: #eaf6fc;
        }

        .speaker-image {
          min-height: 650px;
          overflow: hidden;
        }

        .speaker-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 25%;
        }

        .speaker-content {
          padding: 85px 11%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
        }

        .speaker-content h1 {
          font-family: Georgia, serif;
          font-size: clamp(42px, 5vw, 72px);
          font-weight: normal;
          line-height: 1.15;
          margin: 0 0 22px;
        }

        .speaker-content h2 {
          font-family: Georgia, serif;
          font-size: clamp(19px, 2vw, 29px);
          font-weight: normal;
          color: #3389d3;
          letter-spacing: 0.07em;
          line-height: 1.3;
          margin: 0 0 30px;
        }

        .speaker-content p {
          font-size: 18px;
          line-height: 1.55;
          margin: 0 0 22px;
        }

        .speaker-section.reverse .speaker-image {
          order: 2;
        }

        .speaker-section.reverse .speaker-content {
          order: 1;
        }

        /* WEBSITE AND SOCIAL LINKS */

        .speaker-links {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 12px;
          width: 100%;
        }

        .speaker-website-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 28px;
          border-radius: 50px;
          background: #307fc2;
          border: 1px solid #307fc2;
          color: #ffffff;
          font-size: 14px;
          font-weight: normal;
          text-decoration: none;
          transition: background 0.2s ease,
                      color 0.2s ease;
        }

        .speaker-website-button:hover {
          background: #246aa6;
          color: #ffffff;
        }

        .speaker-section.reverse
        .speaker-website-button {
          background: transparent;
          color: #307fc2;
        }

        .speaker-section.reverse
        .speaker-website-button:hover {
          background: #307fc2;
          color: #ffffff;
        }

        .speaker-instagram {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          color: #ff0080;
          text-decoration: none;
          padding: 8px;
          transition: opacity 0.2s ease;
        }

        .speaker-instagram svg {
          flex-shrink: 0;
        }

        .speaker-instagram:hover {
          opacity: 0.65;
        }

        .instagram-username {
          font-size: 14px;
          color: #303b4d;
          overflow-wrap: anywhere;
        }

        /* PROFESSIONAL LOGOS */

        .speaker-logo-container {
          margin-left: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          max-width: 180px;
        }

        .speaker-logo-container a {
          display: block;
          background: transparent;
        }

        .speaker-logo {
          display: block;
          width: auto;
          height: auto;
          max-width: 180px;
          max-height: 100px;
          object-fit: contain;
          transition: opacity 0.2s ease;
        }

        .speaker-logo-container a:hover
        .speaker-logo {
          opacity: 0.75;
        }

        #natalie-schunko .speaker-logo {
          max-width: 125px;
          max-height: 110px;
        }

        #monja-kroetz .speaker-logo-container {
          mix-blend-mode: multiply;
        }

        #monja-kroetz .speaker-logo {
          max-width: 105px;
          max-height: 105px;
        }

        #christian-reuter .speaker-logo {
          max-width: 210px;
          max-height: 90px;
        }

        #christian-reuter .speaker-logo-container {
          max-width: 210px;
        }

        /* CONFERENCE VIDEO */

        .speaker-video-section {
          padding: 80px 7%;
          background: #eaf6fc;
          text-align: center;
        }

        .video-eyebrow {
          display: block;
          font-size: 13px;
          letter-spacing: 3px;
          color: #3389d3;
          margin-bottom: 20px;
        }

        .speaker-video-section h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 4vw, 54px);
          font-weight: normal;
          line-height: 1.2;
          color: #303b4d;
          margin: 0 0 16px;
        }

        .video-subtitle {
          font-size: 18px;
          color: #303b4d;
          margin: 0 0 35px;
        }

        .speaker-video-container {
          position: relative;
          width: 100%;
          max-width: 960px;
          aspect-ratio: 16 / 9;
          margin: 0 auto;
          overflow: hidden;
          background: #000;
        }

        .speaker-video-container iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }

        .youtube-link {
          display: inline-block;
          margin-top: 28px;
          color: #3389d3;
          font-size: 15px;
          text-decoration: none;
          border: 1px solid #3389d3;
          border-radius: 50px;
          padding: 12px 26px;
          transition: background 0.2s ease,
                      color 0.2s ease;
        }

        .youtube-link:hover {
          background: #3389d3;
          color: #fff;
        }

        /* MOBILE VERSION */

        @media (max-width: 800px) {
          .speaker-section {
            grid-template-columns: 1fr;
          }

          .speaker-image,
          .speaker-section.reverse .speaker-image {
            order: 1;
            min-height: 0;
            height: 460px;
          }

          .speaker-content,
          .speaker-section.reverse .speaker-content {
            order: 2;
            padding: 55px 7%;
          }

          .speaker-content h1 {
            font-size: 43px;
          }

          .speaker-content p {
            font-size: 16px;
          }

          .speaker-links {
            gap: 16px;
            margin-top: 18px;
          }

          .speaker-website-button {
            padding: 11px 22px;
            font-size: 13px;
          }

          .speaker-logo-container {
            margin-left: auto;
          }

          .instagram-username {
            font-size: 13px;
          }

          #natalie-schunko .speaker-logo {
            max-width: 90px;
            max-height: 85px;
          }

          #monja-kroetz .speaker-logo {
            max-width: 85px;
            max-height: 85px;
          }

          #christian-reuter .speaker-logo {
            max-width: 155px;
            max-height: 75px;
          }

          .speaker-video-section {
            padding: 50px 5%;
          }

          .video-subtitle {
            font-size: 16px;
            margin-bottom: 25px;
          }
        }
      `}</style>
    </main>
  );
}
