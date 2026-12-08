/**
 * Site content - everything a visitor reads.
 *
 * This is the single source of truth for the portfolio's text. Edit here to update
 * the site; no other file needs to change.
 *
 * Island geometry:
 *   pos   [x, z] in world units (the sailable world is ~470 across)
 *   r     island radius
 *   pier  pier direction in radians (defaults to pointing at Home Harbor)
 */
export const CONTENT = {
  name: 'Muhammad Memon',
  role: 'Statistics & machine learning',
  tagline: 'I study statistics at the University of Toronto and research probabilistic forecasting. Sail between the islands to see what I’ve been working on.',
  islands: [
    {
      id: 'home', kind: 'lighthouse', section: 'home',
      title: 'Home Harbor', sub: 'Start here', color: '#d7263d',
      pos: [0, 0], r: 13, pier: Math.PI / 2, labelY: 23,
      summary: 'Hi, I’m Muhammad. I study Statistical Science at the University of Toronto and research probabilistic forecasting and uncertainty quantification. I’m looking for a summer 2027 research position.',
      body: `<p>Every island holds one chapter: my resume, a bit about me, three things I’ve built or studied, the teams I help run, and a signal tower for getting in touch.</p>
             <p>Sail close to an island and go ashore to read it, or click an island’s name and the boat will take you there. Four bottles are drifting somewhere out at sea, each with a note inside.</p>
             <p>Short on time? Take the guided tour and the lookout will sail you round every island.</p>`,
      actions: ['tour', 'resume'],
      links: [{ label: 'Research page', href: '/research/' }]
    },
    {
      id: 'resume', kind: 'logbook', section: 'resume',
      title: 'The Logbook', sub: 'My resume', color: '#3d9b4f', action: 'Open resume',
      pos: [30, 95], r: 10, labelY: 16,
      summary: 'My full resume on one page: education, experience, projects and skills.',
      actions: ['resume']
    },
    {
      id: 'about', kind: 'cabin', section: 'about',
      title: 'The Cabin', sub: 'About me', color: '#b07a4f',
      pos: [-78, 52], r: 12, labelY: 14,
      summary: 'Specialist in Statistical Science: Theory and Methods at the University of Toronto, St. George.',
      meta: [['Studying', 'Statistical Science, Specialist'], ['School', 'University of Toronto'], ['Graduating', 'May 2028 (expected)'], ['Based in', 'Toronto']],
      body: `<p>My coursework covers probability, mathematical statistics, linear algebra, multivariable calculus and computer science. Outside class I work on the applied side: a machine-learning system that forecasts Ontario electricity prices, a regression study of E. coli at Toronto’s beaches, a search tool over City Council records, and AI tools built at hackathons.</p>
             <p>Away from the keyboard you’ll find me playing chess or badminton, lifting, or gaming.</p>`,
      tags: ['Python', 'R', 'SQL', 'C++', 'Java', 'JavaScript', 'PyTorch', 'pandas', 'scikit-learn', 'LightGBM', 'statsmodels', 'DuckDB', 'Transformers & LLMs', 'RAG', 'OCR pipelines', 'Postgres', 'pgvector', 'Docker', 'AWS', 'Google Cloud', 'Git']
    },
    {
      id: 'gridcast', kind: 'turbine', section: 'work',
      title: 'GridCast', sub: 'Machine-learning price forecasting', color: '#2a78d6',
      pos: [110, -150], r: 12, labelY: 24,
      cover: '<path d="M14,70 C40,64 56,40 82,44 C108,48 112,20 136,16 C160,12 172,34 188,30 L188,74 C172,80 160,62 136,66 C112,70 108,86 82,84 C56,82 40,96 14,92 Z" fill="currentColor" opacity=".35"/><polyline points="14,81 48,70 82,64 112,46 136,41 162,50 188,52" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="currentColor"><circle cx="82" cy="64" r="6"/><circle cx="136" cy="41" r="6"/></g>',
      summary: 'A pre-registered research project that forecasts tomorrow’s hourly Ontario electricity prices every morning, with a calibrated range around each one, then scores itself against the real prices.',
      meta: [['Started', 'October 2026'], ['Methods', 'Quantile regression, conformal prediction, structural-break tests'], ['Built with', 'Python, pandas, LightGBM, scikit-learn, statsmodels, DuckDB']],
      body: `<p>I built the whole pipeline. A Python collector on an Azure Linux server pulls the grid operator’s public market reports every hour, and over 13,000 raw files are parsed and validated into 12 tables with pandas and Pandera, then analysed with DuckDB SQL. From those I engineer point-in-time features (lagged prices, demand, generation, holidays and weather forecasts for eight Ontario cities), with automated tests that stop the model seeing anything published after forecast time.</p>
             <p>The model is LightGBM gradient-boosted quantile regression, tuned with Optuna and calibrated with conformalized quantile regression, which predicts 21 quantiles for each of the next day’s 24 hours. On a pre-registered test year it had never seen (392 days, including a winter cold snap), it scored 10–23% better (CRPS) than LEAR, SARIMAX and reusing yesterday’s prices, significant after multiple-comparison correction, with 90% ranges that caught 90.1% of actual prices. Its median was also 38% more accurate than the grid operator’s own price forecast, which comes out 11 hours later. Since October a new forecast has been published every morning before the 10:00 a.m. bid deadline: over the first 52 days, its 90% ranges caught 89.5% of real prices.</p>
             <p>The study was pre-registered before any model saw data. Its first finding: Ontario’s May 2025 market redesign didn’t shift average prices beyond normal year-to-year swings, but within-day volatility rose more than at any of 48 placebo dates.</p>`,
      tags: ['Machine learning', 'Quantile regression', 'Time-series forecasting', 'Data analysis', 'Statistical testing', 'LightGBM', 'scikit-learn', 'pandas', 'DuckDB'],
      links: [
        { label: 'View the project', href: 'https://gridcast.muhammadmemon.ca' },
        { label: 'Technical report (PDF)', href: '/assets/GridCast_Technical_Report.pdf' },
        { label: 'Source on GitHub', href: 'https://github.com/Muhammad-Memon542/GridCast' }
      ]
    },
    {
      id: 'lectra', kind: 'knot', section: 'work',
      title: 'Lectra', sub: '2nd place, EmberHacks 2025', color: '#6f5ce6',
      pos: [88, 64], r: 11, labelY: 17,
      cover: '<rect x="30" y="18" width="92" height="62" rx="8" fill="currentColor"/><g fill="rgba(0,0,0,.18)"><rect x="42" y="32" width="54" height="7" rx="3.5"/><rect x="42" y="46" width="68" height="7" rx="3.5"/><rect x="42" y="60" width="40" height="7" rx="3.5"/></g><g fill="currentColor"><rect x="132" y="52" width="8" height="30" rx="4"/><rect x="146" y="38" width="8" height="58" rx="4"/><rect x="160" y="58" width="8" height="18" rx="4"/><rect x="174" y="46" width="8" height="42" rx="4"/></g>',
      summary: 'An AI lecture companion that turns lecture audio and whiteboard photos into accessible notes.',
      meta: [['Result', '2nd of 30+ teams'], ['Built in', '24 hours'], ['Built with', 'Python, Gemini API, OCR']],
      body: `<p>Lectra runs a multimodal pipeline: it transcribes the lecture audio, reads the board with OCR, and uses Gemini to combine both into notes formatted for accessibility. Transcription accuracy came in at around 92%.</p>
             <p>We shipped the whole prototype end to end during the 24-hour hackathon and placed second out of more than 30 teams for tackling a real accessibility gap.</p>`,
      tags: ['Multimodal AI', 'Accessibility', 'Hackathon'],
      /*
       * Hiring managers look for a live demo or source on every project, so add links
       * to the other islands once each has somewhere public to point at. The first link
       * renders as the primary button and the rest as outlines; external links open in a
       * new tab. The same `links` array works on any island.
       */
      links: [
        { label: 'Source on GitHub', href: 'https://github.com/Muhammad-Memon542/Lectra' }
      ]
    },
    {
      id: 'beaches', kind: 'crystal', section: 'work',
      title: 'Beach Water', sub: 'E. coli across Toronto beaches', color: '#e8962e',
      pos: [124, -46], r: 12, labelY: 17,
      cover: '<path d="M10,78 C30,66 50,66 70,78 C90,90 110,90 130,78 C150,66 170,66 190,78 L190,112 L10,112 Z" fill="currentColor" opacity=".35"/><g fill="currentColor"><path d="M52,14 C52,14 38,34 38,44 A14,14 0 0 0 66,44 C66,34 52,14 52,14 Z"/><rect x="104" y="40" width="12" height="30" rx="3"/><rect x="122" y="26" width="12" height="44" rx="3"/><rect x="140" y="12" width="12" height="58" rx="3"/></g>',
      summary: 'A regression study, with three classmates, of whether rain raises E. coli at every Toronto beach by the same amount.',
      meta: [['Course', 'STA302, Methods of Data Analysis I'], ['When', 'Fall 2026'], ['Team', '4 students'], ['Methods', 'Linear regression, model selection, diagnostics']],
      body: `<p>Toronto Public Health closes a beach when E. coli passes 100 per 100 mL, but lab results take more than 18 hours. We asked which weather and water conditions go with high E. coli, and whether rain affects every beach equally.</p>
             <p>Using 1,573 beach-days at 10 supervised beaches from the City’s open data, we fit a log-linear regression with a rain × beach interaction, picked the final model from 4 candidates with stepwise AIC/BIC and partial F-tests, and checked it with residual plots, Cook’s distance, DFFITS and VIF.</p>
             <p>River-mouth beaches reacted most: each extra 10 mm of rain went with 64% more E. coli at Marie Curtis, against 6% less at Gibraltar Point, and after more than 15 mm river-mouth beaches averaged over four times the unsafe level. Rain on the day (+42%) and murky water (+64%) raised E. coli everywhere.</p>`,
      tags: ['Linear regression', 'Model selection', 'Regression diagnostics', 'Public health', 'Open data']
    },
    {
      id: 'leadership', kind: 'observatory', section: 'lab', heading: 'Leadership',
      title: 'The Observatory', sub: 'Leadership and teams', color: '#5d82b0',
      pos: [-98, -72], r: 10, labelY: 14,
      summary: 'The student teams and communities I help run outside class.',
      body: `<ul>
               <li><strong>UTMIST, Finance &amp; Internal Operations Director</strong> (Sep 2026 to now). I built the $50K+ budget for all 13 departments of one of U of T’s largest AI/ML student organizations, with 150+ volunteers, and automated it in Excel so every department’s budget feeds a master budget that updates itself. I also handle financial records, University funding applications, procurement and reimbursements, so the AI conference, hackathons and 10+ ML project teams stay on track.</li>
               <li><strong>DeerHacks, Associate</strong> (Sep 2026 to now). I help organize UTM’s largest annual hackathon, 36 hours with 300+ hackers selected from 600+ applicants, supporting logistics, workshops and sponsor coordination.</li>
               <li><strong>U of T Computer Science Student Council, Logistics Coordinator</strong> (Sep 2025 to Apr 2026). I coordinated 12+ workshops and events reaching 400+ students and aligned timelines, approvals and purchasing across three teams, keeping 95% of events on schedule.</li>
               <li><strong>CodeCipher, Founder</strong> (2024). I started a non-profit teaching coding to 100+ high-school students across 4 schools, with a three-tier curriculum from beginner to advanced. 90% of 80+ participants reported better coding skills and confidence.</li>
             </ul>`
    },
    {
      id: 'contact', kind: 'tower', section: 'contact',
      title: 'Signal Tower', sub: 'Get in touch', color: '#e0b400',
      pos: [-24, 150], r: 10, labelY: 22,
      summary: 'I’m looking for a summer 2027 research position in statistics or machine learning. Internships, research, or a hackathon team that needs one more? My inbox is open.',
      body: `<p>Email is the quickest way to reach me, and I’m also on LinkedIn and GitHub. My resume is in the Logbook if you’d like the full picture.</p>`,
      actions: ['resume'],
      links: [
        { label: 'muhammadmemon542@gmail.com', href: 'mailto:muhammadmemon542@gmail.com' },
        { label: 'Research page', href: '/research/' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-memon22' },
        { label: 'GitHub', href: 'https://github.com/Muhammad-Memon542' }
      ]
    }
  ],
  bottles: [
    { pos: [46, 34], note: 'Chess, badminton, weightlifting and video games. That’s where the rest of my week goes.' },
    { pos: [-136, -8], note: 'Lectra went from nothing to a working, prize-winning prototype inside a single 24-hour hackathon.' },
    { pos: [166, 22], note: 'This whole archipelago is built in code — no image files, no textures. Every shape you see is generated at runtime.' },
    { pos: [-52, -152], note: 'DeerHacks picks 300+ hackers from over 600 applicants. If you’re one of them, come say hi.' }
  ],
  /* The resume shown in the Logbook. The downloadable PDF lives in /assets (filename below). */
  resume: {
    filename: 'Muhammad_Memon_Resume.pdf',
    contact: [
      { label: 'muhammadmemon542@gmail.com', href: 'mailto:muhammadmemon542@gmail.com' },
      { label: 'muhammadmemon.ca', href: 'https://muhammadmemon.ca' },
      { label: 'github.com/Muhammad-Memon542', href: 'https://github.com/Muhammad-Memon542' },
      { label: 'linkedin.com/in/muhammad-memon22', href: 'https://www.linkedin.com/in/muhammad-memon22' }
    ],
    sections: [
      { title: 'Education', entries: [
        { title: 'University of Toronto, St. George', right: 'Toronto, ON',
          sub: 'Bachelor of Science, Specialist in Statistical Science: Theory and Methods', subRight: 'Expected May 2028',
          bullets: ['<strong>Relevant Coursework:</strong> Regression Analysis, Probability, Mathematical Statistics, Linear Algebra, Calculus'] }
      ] },
      { title: 'Research & Projects', entries: [
        { title: 'GridCast — Probabilistic Electricity Price Forecasting', tech: 'Python, LightGBM, Azure', right: 'Oct 2026 – Present',
          bullets: ['Beat LEAR, SARIMAX and persistence by <strong>10–23% CRPS</strong> on a <strong>392-day</strong> pre-registered test (p < 0.001).',
                    'Cut error <strong>38%</strong> vs. the grid operator’s own forecast, with <strong>90.1%</strong> coverage and <strong>22–35% narrower</strong> intervals.',
                    'Shipped a live Azure pipeline over <strong>13,000+</strong> reports: <strong>52/52</strong> forecasts before the bid deadline, <strong>89.5%</strong> coverage.',
                    'Showed Ontario’s 2025 market redesign <strong>tripled</strong> intraday volatility, beyond all <strong>48</strong> placebo dates (p = 0.02).'] },
        { title: 'E. coli Across Toronto Beaches — Research Project', tech: 'Regression, team of 4', right: 'Sep 2026 – Dec 2026',
          bullets: ['Modelled <strong>1,573</strong> beach-days at <strong>10</strong> Toronto beaches with log-linear regression and a rain × beach interaction.',
                    'Found river mouths react most: <strong>+64%</strong> E. coli per 10 mm of rain at Marie Curtis vs. <strong>−6%</strong> at Gibraltar Point.',
                    'Selected the model from <strong>4</strong> candidates via stepwise AIC/BIC and partial F-tests, with full influence diagnostics.'] },
        { title: 'ReportBack TO — Cited QA over Council Records', tech: 'Python, Postgres, pgvector', right: 'Nov 2026 – Present',
          bullets: ['Ingested <strong>4,395</strong> directives, <strong>2,818</strong> staff reports (<strong>23,561</strong> sections) and <strong>46,815</strong> votes into Postgres.',
                    'Built a <strong>7,940</strong>-edge citation graph at <strong>99%</strong> precision that recovers <strong>95%</strong> of ground-truth report links.',
                    'Crawled <strong>2,898</strong> agenda items and <strong>4,134</strong> Council considerations at a polite <strong>1</strong> request/second.'] },
        { title: 'Lectra — 2nd of 30+ Teams, EmberHacks 2025', tech: 'Python, Gemini API, OCR', right: '2025',
          bullets: ['Built a multimodal lecture-notes app in <strong>24 hours</strong> (<strong>~92%</strong> transcription accuracy), placing <strong>2nd of 30+</strong> teams.'] }
      ] },
      { title: 'Experience & Leadership', entries: [
        { title: 'Finance & Internal Operations Director', right: 'Sep 2026 – Present',
          sub: 'University of Toronto Machine Intelligence Student Team (UTMIST)', subRight: 'Toronto, ON',
          bullets: ['Built the <strong>$50K+</strong> budget for all <strong>13</strong> departments of a <strong>150+</strong>-volunteer AI/ML club, from conference to hackathons.',
                    'Automated budgeting in <strong>Excel</strong>: all <strong>13</strong> department budgets now feed a self-updating master budget.',
                    'Oversee procurement, reimbursements and University funding applications for <strong>10+</strong> ML project teams.'] },
        { title: 'Associate Organizer', right: 'Sep 2026 – Present',
          sub: 'DeerHacks, University of Toronto Mississauga', subRight: 'Mississauga, ON',
          bullets: ['Help run UTM’s largest hackathon: <strong>36 hours</strong>, <strong>300+</strong> hackers selected from <strong>600+</strong> applicants (~<strong>1 in 2</strong> admitted).',
                    'Support logistics, technical workshops and sponsor coordination for <strong>300+</strong> participants.'] },
        { title: 'Logistics Coordinator', right: 'Sep 2025 – Apr 2026',
          sub: 'U of T Computer Science Student Council', subRight: 'Toronto, ON',
          bullets: ['Coordinated <strong>12+</strong> technical workshops and events reaching <strong>400+</strong> students.',
                    'Kept <strong>95%</strong> of events on schedule by aligning timelines, approvals and purchasing across <strong>3</strong> teams.'] },
        { title: 'Founder', right: '2024',
          sub: 'CodeCipher (non-profit)',
          bullets: ['Founded a non-profit teaching coding to <strong>100+</strong> high-school students across <strong>4</strong> schools.',
                    'Designed a <strong>3</strong>-tier curriculum (beginner to advanced); <strong>90%</strong> of <strong>80+</strong> surveyed reported stronger skills and confidence.'] }
      ] },
      { title: 'Technical Skills', rows: [
        ['Statistics', 'regression and model selection, quantile regression, conformal prediction, time series, hypothesis testing'],
        ['Machine Learning', 'PyTorch, scikit-learn, LightGBM, Optuna, Transformers & LLMs, RAG'],
        ['Languages & Tools', 'Python, R, SQL, C++, Java, JavaScript; pandas, statsmodels, DuckDB, Postgres, pgvector, Excel, Docker, Git, Azure, AWS'],
        ['Interests', 'chess, badminton, weightlifting, video games']
      ] }
    ]
  },
  /*
   * The guided tour: the order the lookout visits the islands and what he says at each.
   * Keep lines short; they're typed into a speech bubble over the boat. The island's own
   * panel opens after each line, so the bubble only needs the headline.
   */
  tour: {
    stops: [
      { id: 'home', line: 'Ahoy, and welcome aboard! I’ll show you round Muhammad’s islands. He studies statistics at U of T and builds ML tools.' },
      { id: 'about', line: 'The Cabin: the man himself. Statistical Science at the University of Toronto, graduating in 2028.' },
      { id: 'leadership', line: 'The Observatory! He helps run UTMIST, one of U of T’s biggest AI clubs, and the DeerHacks hackathon.' },
      { id: 'gridcast', line: 'GridCast! His pre-registered research forecasts tomorrow’s Ontario power prices every morning, then checks itself against the real ones.' },
      { id: 'beaches', line: 'Beach Water: a regression study of E. coli at 10 Toronto beaches. After heavy rain, steer clear of the river mouths!' },
      { id: 'lectra', line: 'Lectra! Built in 24 hours, 2nd of 30+ teams at EmberHacks. Lectures in, accessible notes out.' },
      { id: 'resume', line: 'The Logbook has the whole voyage on one page, with a PDF to take with you.' },
      { id: 'contact', line: 'Last stop: the Signal Tower. Internship, research or a hackathon team in mind? Send a signal!' }
    ],
    /* one of these, then "Next stop: …", as the boat casts off */
    sailing: ['Anchors aweigh!', 'Hold on to your hat!', 'Full sail ahead!', 'Steady as she goes!', 'Trim the sails!', 'Onward!'],
    paused: 'Aye, you have the helm! Press Resume when you want me back.',
    finale: 'That’s the whole archipelago! Thanks for sailing with me. The sea’s all yours now.'
  },
  /* Credit line at the foot of the plain page. */
  colophon: { text: 'Built by hand with Three.js and plain JavaScript. No framework, no image files.', label: 'Read this site’s source on GitHub', href: 'https://github.com/Muhammad-Memon542/muhammad-memon-portfolio' },
  allBottles: 'That’s all four. Thorough people make the best collaborators, so come say hi at the Signal Tower.',
  allIslands: 'You’ve visited every island. Thanks for sailing all the way through.'
};
