import Image from "next/image";
import styles from "./page.module.css";

const discussionTopics = [
  {
    num: "01",
    title: "Youth opportunity",
    text: "Listen to young residents about skills development, access to opportunity, enterprise, and the barriers they face.",
  },
  {
    num: "02",
    title: "Infrastructure and services",
    text: "Hear residents' priorities on roads, drainage, public spaces, and the everyday services that affect neighbourhood life.",
  },
  {
    num: "03",
    title: "Accountability and inclusion",
    text: "Make space for residents across Westlands to raise concerns, ask questions, and take part in public conversations.",
  },
];

const wards = [
  "Kitisuru",
  "Parklands / Highridge",
  "Karura",
  "Kangemi",
  "Mountain View",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a className={styles.brand} href="#top" aria-label="Moses Budamba Mudavadi home">
            <span className={styles.brandMark}>MBM</span>
            <span>
              <span className={styles.brandName}>Moses Budamba Mudavadi</span>
              <span className={styles.brandSub}>Westlands · 2027</span>
            </span>
          </a>
          <nav className={styles.nav} aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#priorities">Discussion Topics</a>
            <a href="#westlands">The Wards</a>
            <a className={styles.navCta} href="#contact">Connect</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Westlands Constituency · Nairobi</p>
              <h1 id="hero-title">
                A Conversation About
                <br />
                <span>Westlands’ Future.</span>
              </h1>
              <p className={styles.heroLead}>
                Moses Budamba Mudavadi is associated with the United Democratic Alliance (UDA)
                and is focused on the Westlands parliamentary seat ahead of the 2027 General
                Election. This page introduces the campaign and the constituency it hopes to serve.
              </p>
              <div className={styles.heroActions}>
                <a className={`${styles.btn} ${styles.btnGold}`} href="#priorities">Explore the topics</a>
                <a className={`${styles.btn} ${styles.btnOutline}`} href="#westlands">Meet the wards</a>
              </div>
            </div>
            <div className={styles.heroPortrait}>
              <div className={styles.heroPortraitFrame} aria-hidden="true" />
              <Image
                className={styles.portraitImg}
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80"
                alt="Illustrative photograph of a parliamentary chamber"
                width={940}
                height={1240}
                priority
                sizes="(max-width: 1020px) 100vw, 42vw"
              />
              <div className={styles.portraitCaption}>
                <strong>Westlands Constituency</strong>
                <span>Public service · Representation · Accountability</span>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.trustStrip} aria-label="Campaign overview">
          <div className={`${styles.container} ${styles.trustGrid}`}>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>UDA</div>
              <div className={styles.trustLabel}>Party affiliation</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>5</div>
              <div className={styles.trustLabel}>Westlands wards</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>2027</div>
              <div className={styles.trustLabel}>General Election</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>1</div>
              <div className={styles.trustLabel}>Shared constituency</div>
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
                sizes="(max-width: 1020px) 100vw, 45vw"
              />
              <div className={styles.aboutAccent} aria-hidden="true" />
            </div>
            <div className={styles.aboutContent}>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>About this campaign</p>
                <h2>Westlands Deserves a Clear Conversation.</h2>
              </div>
              <p>
                Moses Budamba Mudavadi is presenting himself in connection with the United
                Democratic Alliance (UDA) and the 2027 Westlands parliamentary contest.
                This website is an introductory campaign profile, not a substitute for
                independently verified public records.
              </p>
              <p>
                The constituency brings together neighbourhoods with different needs and
                experiences. The purpose of this platform is to make the campaign’s points
                of discussion visible and encourage residents to take part in the conversation.
              </p>
              <div className={styles.signature}>
                <span className={styles.sigMark} aria-hidden="true">MBM</span>
                <span className={styles.sigText}>
                  <strong>Moses Budamba Mudavadi</strong>
                  <span>Westlands · Nairobi</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`} id="priorities">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={styles.sectionEyebrow}>Community conversation</p>
              <h2>Issues Worth Discussing.</h2>
              <p>
                These are discussion areas for listening to residents. They are not presented
                as funded projects, confirmed policy commitments, or completed achievements.
              </p>
            </div>
            <div className={styles.prioritiesGrid}>
              {discussionTopics.map((item) => (
                <article className={styles.priorityCard} key={item.num}>
                  <span className={styles.priorityNum}>{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionNavy}`} id="westlands">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={`${styles.sectionEyebrow} ${styles.goldEyebrow}`}>The constituency</p>
              <h2>One Westlands. Five Wards.</h2>
              <p>
                Westlands Constituency includes five wards. Each community has its own
                priorities and should have an opportunity to be heard.
              </p>
            </div>
            <div className={styles.wardsGrid}>
              {wards.map((ward) => (
                <div className={styles.ward} key={ward}>
                  <div className={styles.wardName}>{ward}</div>
                  <div className={styles.wardLabel}>Westlands Constituency</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand} id="contact">
          <div className={`${styles.container} ${styles.ctaInner}`}>
            <div>
              <h2>Stay Informed. Take Part.</h2>
              <p>
                For a public profile and further information, visit the external profile
                linked below. No unverified phone number or email address is published here.
              </p>
            </div>
            <div>
              <a
                className={`${styles.btn} ${styles.btnDark}`}
                href="https://myleader.co.ke/public/aspirants/moses-budamba-mudavadi"
                target="_blank"
                rel="noopener noreferrer"
              >
                View public profile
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
                <span className={styles.brandMark}>MBM</span>
                <span>
                  <span className={styles.brandName}>Moses Budamba Mudavadi</span>
                  <span className={styles.brandSub}>Westlands · 2027</span>
                </span>
              </a>
              <p>
                An introductory campaign profile focused on Westlands Constituency and
                the issues residents want to discuss.
              </p>
            </div>
            <div className={styles.footerCol}>
              <h4>Explore</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#about">About</a></li>
                <li><a href="#priorities">Discussion topics</a></li>
                <li><a href="#westlands">The five wards</a></li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Public information</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="https://myleader.co.ke/public/aspirants/moses-budamba-mudavadi" target="_blank" rel="noopener noreferrer">
                    My Leader profile
                  </a>
                </li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Campaign details</h4>
              <p>United Democratic Alliance (UDA)</p>
              <p>Westlands Constituency, Nairobi</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>
              © {new Date().getFullYear()} Moses Budamba Mudavadi. Campaign information should
              be checked against official sources before publication.
            </p>
            <p>Westlands · Nairobi</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
