const CTA = "Request a consultation";

const practices = [
  {
    title: "Separation & Divorce",
    text: "Clear strategy for contested, uncontested, high-asset, and complex property matters.",
    image: "/images/separation__divorce-6d6b99813a.jpg",
  },
  {
    title: "Custody & Child Support",
    text: "Focused guidance when your children, stability, and future are at stake.",
    image: "/images/custody__child_support-f67bbcb89f.jpg",
  },
  {
    title: "Family Creation",
    text: "Experienced counsel for surrogacy, adoption, LGBTQ+, and non-traditional families.",
    image: "/images/family_creation-b67ce5a788.jpg",
  },
  {
    title: "Premarital Agreements",
    text: "Thoughtful agreements that protect what you have built and clarify what comes next.",
    image: "/images/premarital_agreements-8ee013f4b6.jpg",
  },
];

const faqs = [
  [
    "Why work with a Certified Family Law Specialist?",
    "Certification reflects focused family-law experience and demonstrated expertise. Andriea Aden has practiced exclusively in family law since 2010 and has been certified by the State Bar of Nevada since 2017.",
  ],
  [
    "Do you handle complex or high-asset divorces?",
    "Yes. The firm has extensive experience litigating and negotiating high-asset divorces, complex property distribution, alimony, and post-decree matters.",
  ],
  [
    "Can every family-law matter be settled outside court?",
    "No two cases are alike. Some call for firm litigation while others benefit from negotiation or mediation. The firm builds a case-specific approach around your facts and goals.",
  ],
  [
    "Is the firm accepting new clients?",
    "Yes. Aden Law is currently open and accepting new clients in Reno and Northern Nevada.",
  ],
];

export default function Home() {
  return (
    <main>
      <div className="open-bar">Now accepting new clients in Reno, Nevada</div>

      <nav aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Aden Law home">
          <img src="/images/logo-80f699bc2f.jpg" alt="Aden Law" />
        </a>
        <div className="nav-links">
          <a href="#practice">Practice Areas</a>
          <a href="#approach">Our Approach</a>
          <a href="#team">Team</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="button nav-button" href="#contact">{CTA}</a>
      </nav>

      <header className="hero" id="top">
        <img
          className="hero-image"
          src="/images/hero-new-fd46fe8d86.jpg"
          alt="Andriea Aden, Certified Family Law Specialist"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Certified Family Law Specialist</p>
          <h1>Your family.<br />Your future.<br /><em>Fiercely protected.</em></h1>
          <p className="intro">Experienced family and divorce counsel to make sense of your options and move forward with clarity.</p>
          <a className="button" href="#contact">{CTA}</a>
        </div>
        <div className="hero-mark">A</div>
      </header>

      <section className="proof-strip" aria-label="Firm credentials">
        <div><strong>2010</strong><span>Exclusively family law</span></div>
        <div><strong>2017</strong><span>Board certified specialist</span></div>
        <div><strong>Top 4</strong><span>Law school class rank</span></div>
        <div><strong>Reno</strong><span>Locally rooted counsel</span></div>
      </section>

      <section className="practice section" id="practice">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">What we handle</p>
            <h2>Family law is all we do.</h2>
          </div>
          <p>Deep focus brings perspective. From negotiated agreements to complex courtroom disputes, your case receives a strategy built for its particular facts.</p>
        </div>
        <div className="practice-grid">
          {practices.map((practice, index) => (
            <article className="practice-card" key={practice.title}>
              <img src={practice.image} alt="" />
              <div className="card-overlay" />
              <span>0{index + 1}</span>
              <div>
                <h3>{practice.title}</h3>
                <p>{practice.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="approach-image">
          <img src="/images/tcwi-background-def92b2b15.jpg" alt="Aden Law legal team" />
          <div className="credential-card">
            <img src="/images/exp-badge-alt1-e4256056c8.png" alt="Expertise Best Family Lawyers in Reno" />
            <p>Recognized experience.<br /><strong>Personal strategy.</strong></p>
          </div>
        </div>
        <div className="approach-copy">
          <p className="eyebrow">Zealous advocacy. Sound judgment.</p>
          <h2>The right approach is the one your case needs.</h2>
          <p>Some matters require a fierce advocate ready to go to the mat. Others call for a cooperative path that protects relationships and lowers conflict. We know the difference, and we prepare for both.</p>
          <div className="principles">
            <div><b>01</b><span><strong>Listen closely</strong>Your priorities shape the strategy.</span></div>
            <div><b>02</b><span><strong>Prepare completely</strong>Details make the difference in negotiation and court.</span></div>
            <div><b>03</b><span><strong>Act decisively</strong>Clear advice helps you move forward.</span></div>
          </div>
          <a className="text-link" href="#contact">{CTA} <span>↗</span></a>
        </div>
      </section>

      <section className="recognition section">
        <div className="section-heading recognition-heading">
          <div>
            <p className="eyebrow dark">Recognition</p>
            <h2>Respected by peers.<br />Trusted by clients.</h2>
          </div>
          <blockquote>“Andriea is a force of nature. I highly recommend her to anyone who needs an aggressive and competent family attorney.” <cite>— DP, former client</cite></blockquote>
        </div>
        <div className="badges" aria-label="Awards and recognitions">
          <img src="/images/top10-badge-d7025889b3.jpg" alt="Top 10 Family Law Attorney" />
          <img src="/images/top100-badge-f571dec7b2.jpg" alt="Top 100 Association of American Trial Lawyers" />
          <img src="/images/best10-badge-6df39f2234.jpg" alt="10 Best Attorney Client Satisfaction" />
          <img src="/images/reno2022-1-648c7d881f.png" alt="Best of Reno 2022 winner" />
          <img src="/images/reno2024-7686732c9a.png" alt="Best of Reno 2024 winner" />
        </div>
      </section>

      <section className="team section" id="team">
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <img src="/images/aden-headsot-3341b9954e.jpg" alt="Andriea A. Aden" />
          </div>
          <div className="quote-card">“Protecting your family as if it were our own.”</div>
        </div>
        <div className="team-copy">
          <p className="eyebrow dark">Meet Andriea</p>
          <h2>Focused experience.<br />Grounded values.</h2>
          <p>Andriea A. Aden moved to Reno after graduating fourth in her class from the University of South Dakota School of Law. She brings a strong work ethic, direct counsel, and more than fifteen years of family-law focus to every client relationship.</p>
          <ul>
            <li>Certified Family Law Specialist</li>
            <li>State Bar of Nevada member</li>
            <li>Experienced mediator and litigator</li>
            <li>Hero in Heels honoree and community sponsor</li>
          </ul>
          <a className="button dark-button" href="#contact">{CTA}</a>
        </div>
      </section>

      <section className="voices section">
        <div className="voice-image">
          <img src="/images/testimonials-placeholder-d817d35062.jpg" alt="A family walking together" />
        </div>
        <div className="voice-copy">
          <p className="eyebrow">In their words</p>
          <div className="stars" aria-label="Five stars">★★★★★</div>
          <blockquote>“She was thoroughly prepared and won favorable rulings on all five issues at the hearing, including the modification itself and a relocation.”</blockquote>
          <p className="attribution">AF · Former client</p>
        </div>
      </section>

      <section className="media section">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">Beyond the courtroom</p>
            <h2>A voice in Nevada family law.</h2>
          </div>
          <p>Andriea shares practical knowledge through community conversations, public panels, and legal education.</p>
        </div>
        <div className="media-grid">
          <article>
            <img src="/images/adenlaw-hih-370x247-2e37a87dd6.jpg" alt="Hero in Heels recognition" />
            <p>Community</p><h3>Alice 96.5 Hero in Heels honoree</h3>
          </article>
          <article>
            <img src="/images/post-decree-custody-modifications-370x247-f19f039a12.png" alt="Our Nevada Judges panel" />
            <p>Public education</p><h3>Special host on post-decree custody</h3>
          </article>
          <article>
            <img src="/images/family-court-transparency-370x247-b02f3cb82f.jpg" alt="Family Court Transparency panel" />
            <p>Perspective panel</p><h3>Family court transparency</h3>
          </article>
        </div>
      </section>

      <section className="faq section" id="faq">
        <div>
          <p className="eyebrow dark">Good questions matter</p>
          <h2>Start with clarity.</h2>
          <p className="faq-intro">Family-law decisions can feel overwhelming. The right first step is understanding where you stand.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span>+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <img src="/images/map-form-fe479729ec.jpg" alt="Map of Reno, Nevada" />
        <div className="contact-shade" />
        <div className="contact-copy">
          <p className="eyebrow">Your next chapter starts here</p>
          <h2>Let’s talk about what comes next.</h2>
          <p>Tell us what you are facing. Our team will listen, explain your options, and help you identify the right path forward.</p>
          <a className="button light-button" href="mailto:andriea@adenlaw.net?subject=Consultation request">{CTA}</a>
          <a className="phone" href="tel:7756229245">775.622.9245</a>
        </div>
      </section>

      <footer>
        <img src="/images/footer-logo-9c4ce772b6.png" alt="Aden Law" />
        <p>Family law counsel in Reno, Nevada</p>
        <div><a href="tel:7756229245">775.622.9245</a><span>© Aden Law Firm 2026</span></div>
      </footer>

      <style>{`
        :root { --ink:#202220; --cream:#f2eee6; --paper:#fbfaf6; --rust:#9d4936; --gold:#c1a46f; --sage:#59665d; }
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; background:var(--paper); color:var(--ink); font-family:Arial, Helvetica, sans-serif; }
        a { color:inherit; text-decoration:none; }
        .open-bar { background:var(--rust); color:white; text-align:center; padding:9px 20px; text-transform:uppercase; letter-spacing:2px; font-size:10px; font-weight:700; }
        nav { height:92px; padding:0 5vw; display:flex; align-items:center; justify-content:space-between; background:var(--paper); position:relative; z-index:10; }
        .brand img { width:154px; height:auto; display:block; }
        .nav-links { display:flex; gap:32px; font-size:12px; text-transform:uppercase; letter-spacing:1.4px; }
        .nav-links a:hover { color:var(--rust); }
        .button { display:inline-block; background:var(--rust); color:white; padding:17px 25px; text-transform:uppercase; letter-spacing:1.5px; font-size:11px; font-weight:700; transition:.2s; }
        .button:hover { background:#773426; transform:translateY(-2px); }
        .nav-button { padding:14px 19px; }
        .hero { min-height:720px; position:relative; overflow:hidden; display:flex; align-items:center; padding:80px 8vw; color:white; }
        .hero-image,.hero-shade { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .hero-shade { background:linear-gradient(90deg,rgba(21,26,23,.94) 0%,rgba(21,26,23,.66) 47%,rgba(21,26,23,.08) 75%); }
        .hero-copy { position:relative; z-index:2; max-width:690px; }
        .eyebrow { margin:0 0 24px; text-transform:uppercase; letter-spacing:3px; color:#ddc18d; font-weight:700; font-size:11px; }
        .eyebrow.dark { color:var(--rust); }
        h1,h2,h3,blockquote { font-family:Georgia, 'Times New Roman', serif; }
        h1 { font-size:clamp(56px,7vw,102px); line-height:.91; letter-spacing:-4px; font-weight:400; margin:0 0 30px; }
        h1 em { color:#e7c98e; font-weight:400; }
        .intro { font-family:Georgia,serif; font-size:20px; line-height:1.55; max-width:570px; margin:0 0 35px; color:#eee9df; }
        .hero-mark { position:absolute; right:-20px; bottom:-170px; z-index:1; font-family:Georgia,serif; font-size:530px; line-height:1; color:rgba(255,255,255,.045); }
        .proof-strip { display:grid; grid-template-columns:repeat(4,1fr); background:var(--cream); border-bottom:1px solid #d7d0c3; }
        .proof-strip div { padding:31px 3vw; display:flex; align-items:center; gap:16px; border-right:1px solid #d7d0c3; }
        .proof-strip strong { font:30px Georgia,serif; color:var(--rust); }
        .proof-strip span { max-width:105px; text-transform:uppercase; letter-spacing:1px; font-size:9px; line-height:1.5; }
        .section { padding:115px 7vw; }
        .section-heading { display:grid; grid-template-columns:1.35fr .65fr; gap:8vw; align-items:end; margin-bottom:55px; }
        h2 { font-size:clamp(42px,5.5vw,76px); line-height:1.02; letter-spacing:-2.5px; font-weight:400; margin:0; }
        .section-heading>p { font:17px/1.7 Georgia,serif; color:#5d5c57; margin:0 0 6px; }
        .practice-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }
        .practice-card { min-height:480px; position:relative; overflow:hidden; color:white; padding:24px; display:flex; flex-direction:column; justify-content:space-between; }
        .practice-card img,.card-overlay { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:.5s; }
        .practice-card:hover img { transform:scale(1.05); }
        .card-overlay { background:linear-gradient(180deg,rgba(20,20,18,.1),rgba(20,20,18,.88)); }
        .practice-card>span,.practice-card>div { position:relative; z-index:2; }
        .practice-card>span { font-size:11px; letter-spacing:2px; }
        .practice-card h3 { font-size:29px; line-height:1.05; margin:0 0 14px; font-weight:400; }
        .practice-card p { font-size:12px; line-height:1.6; margin:0; color:#eee; }
        .approach { display:grid; grid-template-columns:1.05fr .95fr; min-height:790px; background:#263029; color:white; }
        .approach-image { position:relative; min-height:680px; }
        .approach-image>img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center; }
        .credential-card { position:absolute; right:-50px; bottom:55px; width:230px; background:var(--paper); color:var(--ink); padding:24px; z-index:2; }
        .credential-card img { width:76px; float:left; margin-right:16px; }
        .credential-card p { font:15px/1.5 Georgia,serif; margin:8px 0 0; }
        .approach-copy { padding:110px 8vw; display:flex; flex-direction:column; justify-content:center; }
        .approach-copy>p:not(.eyebrow) { font:17px/1.7 Georgia,serif; color:#cbd0cb; margin:30px 0; }
        .principles { border-top:1px solid #536058; margin-bottom:35px; }
        .principles div { display:flex; gap:20px; padding:19px 0; border-bottom:1px solid #536058; }
        .principles b { color:#d7bb83; font-size:10px; letter-spacing:2px; }
        .principles span { font-size:12px; color:#bfc6c0; line-height:1.5; }
        .principles strong { display:block; color:white; font:20px Georgia,serif; margin-bottom:4px; }
        .text-link { width:max-content; text-transform:uppercase; letter-spacing:1.5px; font-size:11px; border-bottom:1px solid #d7bb83; padding-bottom:8px; }
        .text-link span { color:#d7bb83; margin-left:12px; }
        .recognition { background:var(--cream); }
        .recognition-heading blockquote { font-size:22px; line-height:1.5; margin:0; color:#454844; }
        cite { display:block; font:10px Arial,sans-serif; letter-spacing:1.5px; text-transform:uppercase; margin-top:18px; color:var(--rust); }
        .badges { display:grid; grid-template-columns:repeat(5,1fr); background:var(--paper); border:1px solid #ddd5c8; }
        .badges img { width:100%; height:155px; object-fit:contain; padding:28px; border-right:1px solid #ddd5c8; filter:saturate(.75); }
        .team { display:grid; grid-template-columns:1fr 1fr; gap:10vw; align-items:center; }
        .portrait-wrap { position:relative; padding:0 0 50px 45px; }
        .portrait-frame { height:650px; background:var(--cream); overflow:hidden; }
        .portrait-frame img { width:100%; height:100%; object-fit:cover; object-position:center top; }
        .quote-card { position:absolute; left:0; bottom:0; width:260px; padding:28px; background:var(--rust); color:white; font:22px/1.35 Georgia,serif; }
        .team-copy>p:not(.eyebrow) { font:17px/1.75 Georgia,serif; color:#5f5e58; margin:28px 0; }
        .team-copy ul { list-style:none; padding:0; margin:0 0 33px; display:grid; grid-template-columns:1fr 1fr; gap:0 25px; }
        .team-copy li { padding:13px 0 13px 20px; border-bottom:1px solid #ddd7cc; font-size:11px; text-transform:uppercase; letter-spacing:.8px; position:relative; }
        .team-copy li:before { content:'•'; position:absolute; left:0; color:var(--rust); }
        .dark-button { background:var(--ink); }
        .voices { background:var(--rust); color:white; padding:0; display:grid; grid-template-columns:1fr 1fr; min-height:590px; }
        .voice-image img { width:100%; height:100%; object-fit:cover; display:block; }
        .voice-copy { padding:90px 9vw; display:flex; flex-direction:column; justify-content:center; }
        .stars { color:#e7c98e; letter-spacing:8px; margin-bottom:28px; }
        .voice-copy blockquote { font-size:clamp(28px,3vw,44px); line-height:1.25; margin:0; }
        .attribution { text-transform:uppercase; letter-spacing:2px; font-size:10px; margin-top:30px; }
        .media-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:25px; }
        .media-grid img { width:100%; aspect-ratio:1.55; object-fit:cover; filter:saturate(.75); }
        .media-grid article>p { color:var(--rust); text-transform:uppercase; letter-spacing:2px; font-size:9px; margin:18px 0 8px; }
        .media-grid h3 { font-size:26px; line-height:1.2; font-weight:400; margin:0; }
        .faq { display:grid; grid-template-columns:.7fr 1.3fr; gap:10vw; background:var(--cream); }
        .faq-intro { font:17px/1.7 Georgia,serif; color:#66635d; max-width:390px; }
        details { border-top:1px solid #c8c1b5; }
        details:last-child { border-bottom:1px solid #c8c1b5; }
        summary { list-style:none; cursor:pointer; display:flex; justify-content:space-between; gap:20px; padding:24px 0; font:21px Georgia,serif; }
        summary::-webkit-details-marker { display:none; }
        summary span { color:var(--rust); font:24px Arial,sans-serif; }
        details[open] summary span { transform:rotate(45deg); }
        details p { max-width:650px; font-size:13px; line-height:1.7; color:#5f5c56; padding:0 40px 24px 0; margin:0; }
        .contact { min-height:620px; padding:100px 8vw; position:relative; display:flex; align-items:center; color:white; overflow:hidden; }
        .contact>img,.contact-shade { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .contact-shade { background:linear-gradient(90deg,rgba(28,31,29,.96),rgba(28,31,29,.75) 55%,rgba(28,31,29,.15)); }
        .contact-copy { position:relative; z-index:2; max-width:700px; }
        .contact-copy>p:not(.eyebrow) { font:18px/1.65 Georgia,serif; max-width:560px; color:#e0ded8; margin:25px 0 35px; }
        .light-button { background:#e9d7b2; color:var(--ink); }
        .phone { margin-left:28px; font:20px Georgia,serif; border-bottom:1px solid #aaa; padding-bottom:4px; }
        footer { min-height:180px; padding:45px 7vw; background:#171b18; color:#bfc3be; display:grid; grid-template-columns:1fr 1fr 1fr; align-items:center; gap:30px; }
        footer img { width:145px; filter:brightness(0) invert(1); opacity:.9; }
        footer>p { font:16px Georgia,serif; text-align:center; }
        footer>div { display:flex; flex-direction:column; align-items:flex-end; gap:10px; text-transform:uppercase; letter-spacing:1px; font-size:9px; }
        footer>div a { color:white; font:18px Georgia,serif; }
        @media (max-width:900px) {
          nav { height:76px; padding:0 20px; }
          .brand img { width:125px; }
          .nav-links { display:none; }
          .nav-button { font-size:9px; padding:12px; }
          .hero { min-height:660px; padding:60px 25px; align-items:flex-end; }
          .hero-image { content:url('/images/adenlaw-hero-2-mobilenew-db9c73debb.jpg'); object-position:center top; }
          .hero-shade { background:linear-gradient(0deg,rgba(20,25,22,.96),rgba(20,25,22,.25) 80%); }
          h1 { letter-spacing:-2px; }
          .proof-strip { grid-template-columns:1fr 1fr; }
          .proof-strip div { padding:22px 18px; }
          .section { padding:80px 22px; }
          .section-heading,.faq { grid-template-columns:1fr; gap:30px; }
          .practice-grid { grid-template-columns:1fr 1fr; }
          .practice-card { min-height:410px; }
          .approach { grid-template-columns:1fr; }
          .approach-image { min-height:550px; }
          .credential-card { right:20px; bottom:-40px; }
          .approach-copy { padding:100px 25px 75px; }
          .badges { grid-template-columns:repeat(3,1fr); }
          .badges img { height:125px; }
          .team { grid-template-columns:1fr; gap:60px; }
          .portrait-frame { height:540px; }
          .voices { grid-template-columns:1fr; }
          .voice-image { height:420px; }
          .media-grid { grid-template-columns:1fr; gap:45px; }
        }
        @media (max-width:560px) {
          .open-bar { font-size:8px; }
          .hero { min-height:690px; }
          h1 { font-size:51px; }
          .intro { font-size:17px; }
          .proof-strip strong { font-size:24px; }
          .proof-strip span { font-size:8px; }
          h2 { font-size:43px; }
          .practice-grid { grid-template-columns:1fr; }
          .practice-card { min-height:390px; }
          .approach-image { min-height:440px; }
          .approach-copy { padding-top:90px; }
          .badges { grid-template-columns:1fr 1fr; }
          .team { padding-left:18px; padding-right:18px; }
          .portrait-wrap { padding-left:20px; }
          .portrait-frame { height:480px; }
          .quote-card { width:225px; font-size:19px; }
          .team-copy ul { grid-template-columns:1fr; }
          .voice-image { height:330px; }
          .voice-copy { padding:70px 25px; }
          .contact { padding:80px 24px; }
          .phone { display:block; margin:25px 0 0; width:max-content; }
          footer { grid-template-columns:1fr; text-align:center; }
          footer img { margin:auto; }
          footer>div { align-items:center; }
        }
      `}</style>
    </main>
  );
}
