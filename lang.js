<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="google-site-verification" content="a8any4Q03iGF3YYqhxrMYxRpkuZJN_E1ZuSJUox4cp8" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Burak Can Topluoğlu, Imports and Data Analysis</title>
  <meta name="description" content="Portfolio and CV of Burak Can Topluoğlu, an import specialist and data analyst in Muğla, Türkiye.">
  <meta name="theme-color" content="#000000">
  <link rel="canonical" href="https://burak-can-topluoglu.github.io/">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23000'/%3E%3Cpath d='M4 23L11 17L17 20L28 8' fill='none' stroke='%23a8d8f5' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Burak Can Topluoğlu">
  <meta property="og:title" content="Burak Can Topluoğlu, Imports and Data Analysis">
  <meta property="og:description" content="I work in imports and think in data.">
  <meta property="og:image" content="https://burak-can-topluoglu.github.io/profile.png">
  <meta property="og:image:alt" content="Burak Can Topluoğlu">
  <meta property="og:url" content="https://burak-can-topluoglu.github.io/">
  <meta name="twitter:card" content="summary">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Burak Can Topluoğlu",
    "url": "https://burak-can-topluoglu.github.io/",
    "image": "https://burak-can-topluoglu.github.io/profile.png",
    "jobTitle": "Import Specialist",
    "worksFor": { "@type": "Organization", "name": "Kılıç Holding" },
    "alumniOf": { "@type": "CollegeOrUniversity", "name": "Hacettepe University" },
    "knowsLanguage": ["tr", "fr", "en"],
    "knowsAbout": ["Import operations", "Foreign trade", "Data analysis", "Market research"],
    "sameAs": [
      "https://www.linkedin.com/in/burak-can-topluoglu",
      "https://theorg.com/org/kilic-holding-a-s/person/burak-can-topluoglu"
    ]
  }
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..700&display=swap">
  <link rel="stylesheet" href="site.css?v=4">
  <style>
    .top .name { margin-right: auto; }
    .langs { display: flex; gap: 4px; }
    .langs button {
      padding: 2px 8px;
      border: 0;
      background: none;
      color: var(--mist);
      font: inherit;
      cursor: pointer;
    }
    .langs button:hover { color: var(--ice); }
    .langs button[aria-pressed="true"] { background: var(--ice); color: var(--black); }
    .hero p { max-width: 52ch; }
    .start { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 36px; }
    .start .main { padding: 14px 24px; background: var(--ice); color: var(--black); font-weight: 500; text-decoration: none; }
    .start .main:hover { background: var(--ink); color: var(--black); }
    .certs a { text-decoration-color: var(--mist); text-decoration-thickness: 1px; }
    .certs a:hover { text-decoration-color: var(--ice); }
    #field { height: clamp(220px, 34vh, 380px); }

    /* Deneyim: logo, firma adı ve konum */
    .job h3 { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
    .job h3 a { text-decoration-color: var(--mist); text-decoration-thickness: 1px; }
    .job h3 a:hover { text-decoration-color: var(--ice); }
    .job .meta { margin-top: 10px; }
    .job .place { color: var(--mist); font-size: 1.0625rem; font-weight: 400; }
    .job .place::before { content: "· "; }

    /* Logolar aynı boyutta kutularda durur, kenar boşlukları kırpılır */
    .logo { flex: none; width: 96px; height: 56px; overflow: hidden; border-radius: 6px; background: #fff; }
    .logo img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .logo.kilic img { object-fit: contain; transform: scale(1.25); }
    .logo.fix { background: #141414; }
    .logo.fix img { transform: scale(1.2); }

    /* İletişim: profiller ve e-posta satırı */
    .profiles { display: flex; flex-wrap: wrap; gap: 12px 28px; margin-top: 40px; }
    .profiles img { width: auto; height: 24px; max-width: 110px; margin-right: 10px; object-fit: contain; vertical-align: -6px; }
    .contact .actions { margin-top: 28px; }

    @media (max-width: 720px) {
      .top nav { order: 3; width: 100%; gap: 4px 14px; font-size: .875rem; }
      #field { height: 170px; }
      .logo { width: 82px; height: 48px; }
    }
    @media print {
      .langs, .start, .profiles, .logo { display: none; }
      .contact .actions { display: block; margin: 8px 0; }
      .contact .actions .button, .contact .actions .copy { display: none; }
    }
  </style>
</head>
<body>
  <a class="skip" href="#main" data-t="skip">Skip to content</a>

  <header class="top">
    <a class="name" href="#main">Burak Can Topluoğlu</a>
    <nav aria-label="Main menu" data-label="label.nav">
      <a href="#experience" data-t="nav.experience">Experience</a>
      <a href="#projects" data-t="nav.projects">Projects</a>
      <a href="#skills" data-t="nav.skills">Skills</a>
      <a href="#contact" data-t="nav.contact">Contact</a>
    </nav>
    <div class="langs" role="group" aria-label="Language" data-label="label.lang">
      <button type="button" data-lang="en" aria-label="EN, English" aria-pressed="true">EN</button>
      <button type="button" data-lang="tr" aria-label="TR, Türkçe" aria-pressed="false">TR</button>
      <button type="button" data-lang="fr" aria-label="FR, Français" aria-pressed="false">FR</button>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <h1 data-t="hero.title">I work in imports and think in data</h1>
      <p data-t="hero.text">I bring data to raw material imports, supplier evaluation and market analysis. Based in Muğla, Türkiye, I work in Turkish, French and English.</p>
      <div class="start">
        <a class="main" href="#projects" data-t="projects.title">Projects</a>
        <a href="#contact" data-t="contact.title">Get in touch</a>
      </div>
    </section>

    <canvas id="field" role="img" aria-label="Decorative drawing: many scattered lines merge into one clear line" data-label="label.field"></canvas>

    <!-- İthalat süreci bölümünü extras.js, bu bölümün hemen altına ekler -->
    <section class="row" id="experience">
      <h2 data-t="exp.title">Experience</h2>
      <div>
        <article class="item job">
          <h3>
            <span class="logo kilic"><img src="logo-kilicdeniz.png" alt="" onerror="this.parentNode.remove()"></span>
            <a href="https://kilicdeniz.com.tr">Kılıç Holding</a>
            <span class="place">Muğla</span>
          </h3>
          <p class="meta"><span data-t="kilic.role">Import Specialist</span> · <span data-t="kilic.date">November 2025 – present</span></p>
          <ul>
            <li data-t="kilic.1">Manage import purchasing with raw material producers worldwide</li>
            <li data-t="kilic.2">Research new suppliers and evaluate commercial proposals</li>
            <li data-t="kilic.3">Prepare and check shipping, customs and banking documents</li>
            <li data-t="kilic.4">Track customs, Ministry of Agriculture and Forestry rules and health certificates</li>
          </ul>
        </article>

        <article class="item job">
          <h3>
            <span class="logo fix"><img src="logo-fix.png" alt="" onerror="this.parentNode.remove()"></span>
            <a href="https://fixdanismanlik.com/">FIX Consulting</a>
            <span class="place">Ankara</span>
          </h3>
          <p class="meta"><span data-t="fix.role">Export and Business Development Consultant</span> · <span data-t="fix.date">February – May 2025</span></p>
          <ul>
            <li data-t="fix.1">Researched markets and competitors in machinery, chemicals, automotive and medical</li>
            <li data-t="fix.2">Prepared proposals and coordinated contracts</li>
            <li data-t="fix.3">Contacted business customers abroad and tracked the results on dashboards</li>
          </ul>
        </article>

        <article class="item job">
          <h3>
            <span class="logo techna"><img src="logo-techna.png" alt="" onerror="this.parentNode.remove()"></span>
            <a href="https://www.groupe-techna.com">TECHNA</a>
            <span class="place" data-t="techna.place">Couëron, France</span>
          </h3>
          <p class="meta"><span data-t="techna.role">Data Analyst Intern</span> · <span data-t="techna.date">July – September 2022 and 2023</span></p>
          <ul>
            <li data-t="techna.1">Worked on commodity data, market research and forecasting</li>
            <li data-t="techna.2">Interpreted in meetings and translated product modules between French and Turkish</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="row" id="projects">
      <h2 data-t="projects.title">Projects</h2>
      <div>
        <article class="item">
          <h3><a href="commodity.html" data-t="p1.title">Feed and agriculture commodity analysis</a></h3>
          <p class="meta" data-t="p1.meta">TECHNA, France. Python, BeautifulSoup, SQL, Excel, Tableau</p>
          <p data-t="p1.text">Cleaned and analysed several years of commodity data, then built interactive dashboards and trend analyses for strategic planning.</p>
        </article>

        <article class="item">
          <h3 data-t="p2.title">Market study for Azerbaijan, Turkmenistan and Iraq</h3>
          <p class="meta" data-t="p2.meta">TECHNA, France. SQL, Excel</p>
          <p data-t="p2.text">Studied livestock statistics, economic indicators, competitors and prices to assess investment opportunities in three countries.</p>
        </article>
      </div>
    </section>

    <section class="row" id="skills">
      <h2 data-t="skills.title">Skills</h2>
      <dl>
        <div><dt data-t="s.imports">Imports</dt><dd data-t="s.importsText">Supplier research, proposal evaluation, shipping documents, customs tracking, SAP</dd></div>
        <div><dt data-t="s.data">Data</dt><dd>Python, SQL, R, Excel, Tableau, Power BI, BigQuery</dd></div>
        <div><dt data-t="s.both">Both</dt><dd data-t="s.bothText">Market research, trend analysis, price and competitor analysis</dd></div>
        <div><dt data-t="s.lang">Languages</dt><dd data-t="s.langText">Turkish (native), French and English (fluent)</dd></div>
      </dl>
    </section>

    <section class="row" id="education">
      <h2 data-t="edu.title">Education and certificates</h2>
      <ul class="certs">
        <li data-t="edu.degree">BA, French Language Education <span data-t="edu.uni">Hacettepe University, 2018 to 2024</span></li>
        <li data-t="edu.trade">Foreign Trade <span>ODTÜ (METU), BİLGEİŞ</span></li>
        <li><a href="https://www.coursera.org/account/accomplishments/verify/8QBOCEXOIHHB">International Business I</a> <span>Coursera</span></li>
        <li><a href="https://www.coursera.org/account/accomplishments/specialization/certificate/U5PDPYVXMSBX">Business Analytics</a> <span data-t="edu.penn">University of Pennsylvania</span></li>
        <li><a href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/RVSO386FLP5N">Google Data Analytics</a> <span>Google</span></li>
        <li><a href="https://www.coursera.org/account/accomplishments/verify/LLP2NHH0SKIM">Databases and SQL for Data Science with Python</a> <span>IBM</span></li>
        <li><a href="https://www.coursera.org/account/accomplishments/verify/9HUKXUI4U7CP">Data Visualization with Tableau</a> <span>Coursera</span></li>
        <li><a href="https://www.coursera.org/account/accomplishments/verify/1FKQP2IU7562">Agile with Atlassian Jira</a> <span>Atlassian</span></li>
      </ul>
    </section>

    <section class="row" id="about">
      <h2 data-t="about.title">About</h2>
      <div class="about">
        <img src="profile.png" alt="Burak Can Topluoğlu" width="260" height="260">
        <p data-t="about.text">I began with agriculture and feed commodity data in France. Today I work on raw material imports at Kılıç Holding, so I know these markets from both the numbers and the paperwork.</p>
      </div>
    </section>

    <section class="contact" id="contact">
      <h2 data-t="contact.title">Get in touch</h2>
      <div class="profiles">
        <a href="https://www.linkedin.com/in/burak-can-topluoglu"><img src="logo-linkedin.webp" alt="" onerror="this.remove()"><span data-t="contact.linkedin">View my LinkedIn</span></a>
        <a href="https://theorg.com/org/kilic-holding-a-s/person/burak-can-topluoglu"><img src="logo-theorg.avif" alt="" onerror="this.remove()"><span data-t="contact.theorg">View my The Org profile</span></a>
      </div>
      <div class="actions">
        <a class="button" href="mailto:burak.can.topluoglu@outlook.com" data-t="contact.mail">Send me an email</a>
        <span class="address">burak.can.topluoglu@outlook.com</span>
      </div>
    </section>
  </main>

  <footer>© 2026 Burak Can Topluoğlu</footer>
  <script src="lang.js?v=4"></script>
  <script src="icons.js?v=3"></script>
  <script src="data.js"></script>
  <script src="preview.js"></script>
  <script src="extras.js?v=3"></script>
  <script src="site.js"></script>
</body>
</html>
