import Image from "next/image";

const services = [
  {
    name: "Signature Manicure",
    description:
      "Classic shaping, detailed cuticle care and a glossy finish tailored to your style.",
    price: "From $35",
  },
  {
    name: "Structured Gel Manicure",
    description:
      "Strength, durability and a clean modern finish for everyday luxury.",
    price: "From $55",
  },
  {
    name: "Gel-X / Extensions",
    description:
      "Soft extensions with custom length, shape and elevated detail work.",
    price: "From $75",
  },
  {
    name: "Custom Nail Art",
    description:
      "Minimal details, chrome accents, glitter moments or statement designs.",
    price: "From $15",
  },
  {
    name: "Pedicure Services",
    description:
      "Relaxing foot care and polished results in a clean, comfortable setting.",
    price: "From $40",
  },
  {
    name: "Color Refresh",
    description:
      "Fresh neutrals, soft pinks, bold blues and seasonal shades curated to you.",
    price: "From $25",
  },
];

const gallery = [
  {
    title: "Soft Pink Gloss",
    tag: "Clean classic",
    image: "/images/nails-soft-pink-diamond.png",
  },
  {
    title: "Simply French",
    tag: "Elegant detail",
    image: "/images/nails-french-blue-gem.png",
  },
  {
    title: "Everyday Nude",
    tag: "Minimal polished",
    image: "/images/nails-car-soft-pink.png",
  },
  {
    title: "Blush Almond",
    tag: "Signature shape",
    image: "/images/nails-nude-blue-gem.png",
  },
  {
    title: "Midnight Blue",
    tag: "Bold color",
    image: "/images/nails-blue-perfume.png",
  },
  {
    title: "Classic Pale Pink",
    tag: "Timeless finish",
    image: "/images/nails-soft-pink-classic.png",
  },
  {
    title: "Slate Gloss",
    tag: "Modern neutral",
    image: "/images/nails-gray-bottle.png",
  },
  {
    title: "Lilac + Silver",
    tag: "Soft glam",
    image: "/images/nails-lilac-silver.png",
  },
];

const highlights = [
  "One-on-one attention in a clean, welcoming studio",
  "Modern manicures with healthy nail care at the center",
  "A signature aesthetic that blends glam, softness and precision",
  "A salon experience that feels elevated without feeling intimidating",
];

const hours = [
  ["Tuesday", "9:00 AM – 6:00 PM"],
  ["Wednesday", "9:00 AM – 6:00 PM"],
  ["Thursday", "9:00 AM – 7:00 PM"],
  ["Friday", "9:00 AM – 7:00 PM"],
  ["Saturday", "10:00 AM – 5:00 PM"],
  ["Sunday", "Closed"],
  ["Monday", "Closed"],
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2c.8 8.7 5.3 13.2 14 14-8.7.8-13.2 5.3-14 14-.8-8.7-5.3-13.2-14-14 8.7-.8 13.2-5.3 14-14Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="siteShell">
      <div className="announcementBar">
        <p>Miami nail artistry · by appointment</p>
        <a href="#contact">
          Reserve your visit <ArrowIcon />
        </a>
      </div>

      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Pao's Nail Studio home">
          <div className="brandLogoWrap">
            <Image
              src="/images/pn-logo.png"
              alt="Pao's Nail Studio logo"
              width={64}
              height={64}
              className="brandLogo"
              priority
            />
          </div>
          <div className="brandText">
            <strong>Pao&apos;s Nail Studio</strong>
            <span>Miami, Florida</span>
          </div>
        </a>

        <nav className="mainNav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#studio">Studio</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="primaryLink" href="#contact">
          Book now <ArrowIcon />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">
            <SparkleIcon /> Modern luxury nail studio
          </p>
          <h1>
            Polished.
            <br />
            Precise.
            <br />
            <em>Unmistakably Pao.</em>
          </h1>
          <p className="heroDescription">
            A modern Miami nail salon blending soft glamour, clean technique and
            personalized artistry. From classic neutrals to bold color moments,
            every set is finished with intention.
          </p>
          <div className="heroActions">
            <a className="goldButton" href="#contact">
              Book your appointment <ArrowIcon />
            </a>
            <a className="secondaryButton" href="#gallery">
              View the work
            </a>
          </div>

          <div className="heroStats">
            <div>
              <strong>Signature</strong>
              <span>Soft pinks, elegant neutrals and detailed finishes</span>
            </div>
            <div>
              <strong>Studio feel</strong>
              <span>Clean, calm and polished with a hint of glam</span>
            </div>
          </div>
        </div>

        <div className="heroVisuals">
          <article className="heroFeatureCard heroFeatureTall">
            <div className="heroImageWrap">
              <Image
                src="/images/nails-soft-pink-diamond.png"
                alt="Soft pink manicure by Pao's Nail Studio"
                fill
                sizes="(max-width: 900px) 100vw, 38vw"
                className="coverImage"
                priority
              />
            </div>
            <div className="heroCardBody">
              <p>Featured set</p>
              <h2>Soft gloss + sculpted detail</h2>
            </div>
          </article>

          <div className="heroStack">
            <article className="heroFeatureCard heroFeatureWide">
              <div className="heroImageWrap">
                <Image
                  src="/images/salon-wide.png"
                  alt="Interior of Pao's Nail Studio"
                  fill
                  sizes="(max-width: 900px) 100vw, 28vw"
                  className="coverImage"
                />
              </div>
              <div className="heroCardBody compact">
                <p>The studio</p>
                <h2>Bright, clean and welcoming</h2>
              </div>
            </article>

            <article className="heroMiniBrand">
              <div className="miniBrandHead">
                <Image
                  src="/images/pao-portrait.png"
                  alt="Portrait of Pao"
                  width={84}
                  height={84}
                  className="ownerThumb"
                />
                <div>
                  <p className="miniLabel">Meet the artist</p>
                  <h2>Pao</h2>
                </div>
              </div>
              <p>
                A refined service experience rooted in detail, beauty and making
                every client feel taken care of.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section introSection" id="about">
        <div className="sectionHeading splitHeading">
          <div>
            <p className="eyebrow dark">
              <SparkleIcon /> The Pao experience
            </p>
            <h2>
              Glamour, <em>modernized.</em>
            </h2>
          </div>
        </div>

        <div className="highlightGrid">
          {highlights.map((item) => (
            <article key={item} className="highlightCard">
              <span>✦</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section servicesSection" id="services">
        <div className="sectionHeading">
          <p className="eyebrow">
            <SparkleIcon /> Services
          </p>
          <h2>
            Nail care, enhancements and <em>signature finishes.</em>
          </h2>
          <p className="sectionLead darkModeText">
            Mock pricing for now — we can swap in the final menu whenever
            you&apos;re ready.
          </p>
        </div>

        <div className="serviceGrid">
          {services.map((service, index) => (
            <article key={service.name} className="serviceCard">
              <div className="serviceCardTop">
                <span className="serviceNumber">0{index + 1}</span>
                <span className="servicePrice">{service.price}</span>
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section gallerySection" id="gallery">
        <div className="sectionHeading splitHeading">
          <div>
            <p className="eyebrow dark">
              <SparkleIcon /> Gallery
            </p>
            <h2>
              Real sets. Real clients. <em>Real Pao.</em>
            </h2>
          </div>
        </div>

        <div className="galleryGrid">
          {gallery.map((item, index) => (
            <figure
              key={item.title}
              className={`galleryCard galleryCard${(index % 4) + 1}`}
            >
              <div className="galleryImageWrap">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="coverImage"
                />
              </div>
              <figcaption>
                <strong>{item.title}</strong>
                <span>{item.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section studioSection" id="studio">
        <div className="studioGrid">
          <div className="studioImages">
            <article className="studioShot large">
              <Image
                src="/images/salon-wide.png"
                alt="Wide view of Pao's Nail Studio"
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                className="coverImage"
              />
            </article>
            <article className="studioShot small">
              <Image
                src="/images/salon-pedicure-corner.png"
                alt="Pedicure area at Pao's Nail Studio"
                fill
                sizes="(max-width: 900px) 100vw, 24vw"
                className="coverImage"
              />
            </article>
          </div>

          <div className="studioContent">
            <p className="eyebrow dark">
              <SparkleIcon /> Inside the salon
            </p>
            <h2>
              A studio that feels calm, bright and intentionally{" "}
              <em>curated.</em>
            </h2>
            <p className="sectionLead">
              Soft gray tones, clean workstations and thoughtful details create
              a space that feels elevated while staying comfortable and
              approachable.
            </p>
            <ul className="studioList">
              <li>Dedicated pedicure and manicure stations</li>
              <li>Carefully displayed color wall for easy shade selection</li>
              <li>Photo-ready styling that reflects our brand</li>
              <li>Designed for clean service and a relaxed visit</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section ownerSection">
        <div className="ownerCard">
          <div className="ownerPortraitWrap">
            <Image
              src="/images/pao-portrait.png"
              alt="Portrait of Pao"
              fill
              sizes="(max-width: 900px) 100vw, 22vw"
              className="coverImage"
            />
          </div>
          <div className="ownerCopy">
            <p className="eyebrow">
              <SparkleIcon /> Meet Pao
            </p>
            <h2>Beauty in the details, always.</h2>
            <p>
              Pao is a proud Colombian mother of two who has turned her passion
              for nails into something much more personal than a salon
              experience. She loves what she does, takes pride in making every
              client feel beautiful, and believes the smallest details make the
              biggest difference.
            </p>
            <p>
              For Pao, great service is also about hospitality. She loves
              welcoming her clients, making them feel at home, and creating an
              experience where good conversation, food, drinks, and genuine care
              are all part of the appointment. Every visit is personal, every
              set is created with intention, and every client is treated like
              family.
            </p>
          </div>
        </div>
      </section>

      <section className="section contactSection" id="contact">
        <div className="contactIntro">
          <p className="eyebrow dark">
            <SparkleIcon /> Contact & booking
          </p>
          <h2>
            Ready for your next <em>appointment?</em>
          </h2>
          <p className="sectionLead">
            Using mock business details for now — we can replace these with the
            final address, phone number, booking link and socials.
          </p>
          <div className="contactButtons">
            <a
              className="goldButton"
              href="https://www.facebook.com/PaoNailStudio/photos"
              target="_blank"
              rel="noreferrer"
            >
              View Facebook <ArrowIcon />
            </a>
            <a
              className="secondaryButton darkSecondary"
              href="mailto:hello@paonailstudio.com"
            >
              Email the studio
            </a>
          </div>
        </div>

        <div className="contactGrid">
          <article className="infoCard">
            <h3>Visit the studio</h3>
            <p>
              7821 coralway suite 121
              <br />
              Miami, FL 33155
            </p>
            <p>
              (786) 327-7874
              <br />
              hello@paonailstudio.com
            </p>
          </article>

          <article className="infoCard">
            <h3>Studio hours</h3>
            <ul className="hoursList">
              {hours.map(([day, value]) => (
                <li key={day}>
                  <span>{day}</span>
                  <strong>{value}</strong>
                </li>
              ))}
            </ul>
          </article>

          <article className="infoCard">
            <h3>Stay connected</h3>
            <p>Instagram: @paonailstudio</p>
            <p>Facebook: Pao Nail Studio</p>
            <p>Booking platform: Booksy link coming soon</p>
          </article>
        </div>
      </section>

      <footer className="siteFooter">
        <div>
          <strong>Pao&apos;s Nail Studio</strong>
          <span>Miami nail artistry with a polished, modern edge.</span>
        </div>
        <p>© 2026 Pao&apos;s Nail Studio. All rights reserved.</p>
      </footer>
    </main>
  );
}
