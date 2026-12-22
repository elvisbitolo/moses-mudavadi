import Image from "next/image";
import styles from "./page.module.css";

const contact = {
  email: "info@mudavadi2027.co.ke",
  phone: "+254 700 123 456",
  phoneHref: "tel:+254700123456",
  instagram: "https://www.instagram.com/mosesbudambamudavadi/",
};

const priorities = [
  {
    num: "01",
    title: "Youth Empowerment",
    text: "Championing skills, enterprise, and meaningful pathways for young people so the next generation can thrive in Westlands and beyond.",
  },
  {
    num: "02",
    title: "Infrastructure Development",
    text: "Upgrading roads, drainage, and public spaces across all five Westlands wards for smoother movement and better living.",
  },
  {
    num: "03",
    title: "Inclusive Governance",
    text: "Ensuring every resident — from Runda to Kibagare — has a voice and access to NG-CDF projects.",
  },
];

const record = [
  {
    year: "2022",
    title: "UDA Nomination",
    text: "Selected as the United Democratic Alliance candidate for Westlands Constituency.",
  },
  {
    year: "2023",
    title: "Grassroots Campaign",
    text: "Door-to-door outreach across Westlands, building support through direct community engagement.",
  },
  {
    year: "2024",
    title: "Public Declarations",
    text: "Official announcement of 2027 MP aspiration; engagement with party leadership and constituents.",
  },
  {
    year: "2027",
    title: "General Election",
    text: "Contesting the Westlands parliamentary seat.",
  },
];

const wards = [
  { name: "Kitisuru", label: "Westlands Ward", home: true },
  { name: "Parklands / Highridge", label: "Westlands Ward" },
  { name: "Karura", label: "Westlands Ward" },
  { name: "Kangemi", label: "Westlands Ward" },
  { name: "Mountain View", label: "Westlands Ward" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a className={styles.brand} href="#top" aria-label="Moses Budamba Mudavadi home">
            <div className={styles.brandMark}>MBM</div>
            <div>
              <span className={styles.brandName}>Moses Budamba Mudavadi</span>
              <span className={styles.brandSub}>For Westlands</span>
            </div>
          </a>
          <nav className={styles.nav} aria-label="Primary">
            <a href="#about">About</a>
            <a href="#priorities">Priorities</a>
            <a href="#record">Record</a>
            <a href="#westlands">Westlands</a>
            <a className={styles.navCta} href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-label="Introduction">
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Westlands Constituency &bull; Nairobi</p>
              <h1>
                Proven Leadership.
                <br />
                <span>A New Chapter for Westlands.</span>
              </h1>
              <p className={styles.heroLead}>
                Hon. Moses Budamba Mudavadi is the UDA aspirant for Westlands Constituency in the 2027 General Election, bringing youthful energy, development focus, and grassroots service.
              </p>
              <div className={styles.heroActions}>
                <a className={`${styles.btn} ${styles.btnGold}`} href="#priorities">
                  The Vision
                </a>
                <a className={`${styles.btn} ${styles.btnOutline}`} href="#record">
                  View Record
                </a>
              </div>
            </div>
            <div className={styles.heroPortrait}>
              <div className={styles.heroPortraitFrame} aria-hidden="true" />
              <Image
                className={styles.portraitImg}
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80"
                alt="Portrait of Moses Budamba Mudavadi"
                width={940}
                height={1240}
                priority
              />
              <div className={styles.portraitCaption}>
                <strong>Moses Budamba Mudavadi</strong>
                <span>UDA Aspirant, Westlands</span>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.trustStrip} aria-label="Key facts">
          <div className={`${styles.container} ${styles.trustGrid}`}>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>1</div>
              <div className={styles.trustLabel}>Aspiration</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>2022</div>
              <div className={styles.trustLabel}>UDA Nominee</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>5</div>
              <div className={styles.trustLabel}>Westlands Wards</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>2027</div>
              <div className={styles.trustLabel}>MP Election</div>
            </div>
          </div>
        </div>

        <section className={styles.section} id="about">
          <div className={`${styles.container} ${styles.aboutGrid}`}>
            <div className={styles.aboutImage}>
              <Image
                className={styles.aboutImg}
                src="https://images.unsplash.com/photo-1590959651373-a3db0f38a961?auto=format&fit=crop&w=1200&q=80"
                alt="Nairobi city skyline"
                width={1200}
                height={1600}
              />
              <div className={styles.aboutAccent} aria-hidden="true" />
            </div>
            <div className={styles.aboutContent}>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>About Mudavadi</p>
                <h2>A Leader Focused on Westlands.</h2>
              </div>
              <p>
                Moses Budamba Mudavadi is the United Democratic Alliance (UDA) aspirant for the Westlands Constituency parliamentary seat in the 2027 General Election. A Nairobi-born leader, he has been actively engaging residents across all five wards — Kitisuru, Parklands/Highridge, Karura, Kangemi, and Mountain View — through door-to-door campaigns and community meetings.
              </p>
              <p>
                His platform focuses on youth empowerment, infrastructure development, and inclusive governance, aiming to deliver tangible progress that reaches every corner of Westlands, from the affluent neighborhoods of Runda and Muthaiga to the informal settlements of Deep Sea, Githogoro, and Kibagare.
              </p>
              <div className={styles.signature}>
                <div className={styles.sigMark} aria-hidden="true">MBM</div>
                <div className={styles.sigText}>
                  <strong>Moses Budamba Mudavadi</strong>
                  <span>UDA Aspirant &bull; Westlands, Nairobi</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`} id="priorities">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={styles.sectionEyebrow}>Priorities for Westlands</p>
              <h2>Priorities That Put People First.</h2>
              <p>A focused agenda for a constituency that deserves responsive representation, real opportunity, and development that leaves no community behind.</p>
            </div>
            <div className={styles.prioritiesGrid}>
              {priorities.map((item) => (
                <article className={styles.priorityCard} key={item.num}>
                  <span className={styles.priorityNum}>{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="record">
          <div className={`${styles.container} ${styles.recordGrid}`}>
            <div className={styles.recordImageWrap}>
              <Image
                className={styles.recordImg}
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80"
                alt="Public leadership and civic engagement"
                width={1200}
                height={1600}
              />
              <div className={styles.recordOverlay}>
                <p>
                  &ldquo;Leadership is earned through service, consistency, and the trust of the people you represent.&rdquo;
                </p>
              </div>
            </div>
            <div>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>Public Record</p>
                <h2>Experience You Can Trust.</h2>
                <p>
                  A consistent record of political service and community engagement in Westlands, built over recent years of campaigning and public service.
                </p>
              </div>
              <ul className={styles.timeline}>
                {record.map((item) => (
                  <li key={item.year}>
                    <div className={styles.tYear}>{item.year}</div>
                    <div className={styles.tContent}>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionNavy}`} id="westlands">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={`${styles.sectionEyebrow} ${styles.goldEyebrow}`}>The Constituency</p>
              <h2>One Westlands. Five Wards. Shared Progress.</h2>
              <p>
                Westlands is one of Nairobi's most dynamic constituencies — home to diverse communities with shared aspirations for accountable leadership and inclusive growth.
              </p>
            </div>
            <div className={styles.wardsGrid}>
              {wards.map((ward) => (
                <div
                  className={`${styles.ward} ${ward.home ? styles.wardHome : ""}`}
                  key={ward.name}
                >
                  <div className={styles.wardName}>{ward.name}</div>
                  <div className={styles.wardLabel}>{ward.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand} id="contact">
          <div className={`${styles.container} ${styles.ctaInner}`}>
            <div>
              <h2>Join the Journey to 2027.</h2>
              <p>
                Be part of a people-driven movement for a stronger, more inclusive Westlands. Reach out, share your voice, and get involved.
              </p>
            </div>
            <div>
              <a
                className={`${styles.btn} ${styles.btnDark}`}
                href="mailto:${contact.email}"
              >
                Contact the Office
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <a className={styles.brand} href="#top">
                <div className={styles.brandMark}>MBM</div>
                <div>
                  <span className={styles.brandName}>Moses Budamba Mudavadi</span>
                  <span className={styles.brandSub}>For Westlands</span>
                </div>
              </a>
              <p>
                A record of service. A vision for progress. Dedicated leadership for the people of Westlands Constituency.
              </p>
            </div>
            <div className={styles.footerCol}>
              <h4>Quick Links</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#about">About</a></li>
                <li><a href="#priorities">Priorities</a></li>
                <li><a href="#record">Public Record</a></li>
                <li><a href="#westlands">Westlands</a></li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Public Profile</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="https://www.nelsonhavi.com/" target="_blank" rel="noopener noreferrer">
                    Reference Site
                  </a>
                </li>
                <li>
                  <a href="https://myleader.co.ke/public/aspirants/moses-budamba-mudavadi" target="_blank" rel="noopener noreferrer">
                    My Leader Profile
                  </a>
                </li>
              </ul>
            </div>
            <div className={`${styles.footerCol} ${styles.footerContact}`}>
              <h4>Contact</h4>
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
              <p>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </p>
              <p>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                  @mosesbudambamudavadi
                </a>
              </p>
              <p className={styles.footerWard}>Kitisuru Ward &bull; Westlands Constituency</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>
              &copy; 2026 Moses Budamba Mudavali. All rights reserved. This is a draft campaign profile website; verify all details before public use.
            </p>
            <p>Built with care for Westlands.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
