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
  tagline: 'I study statistics at the University of Toronto and build forecasts that say how sure they are. Sail between the islands to see what I’ve been working on.',
  islands: [
    {
      id: 'home', kind: 'lighthouse', section: 'home',
      title: 'Home Harbor', sub: 'Start here', color: '#d7263d',
      pos: [0, 0], r: 13, pier: Math.PI / 2, labelY: 23,
      summary: 'Hi, I’m Muhammad. I study Statistical Science at the University of Toronto and research probabilistic forecasting: predictions that come with an honest range. I’m looking for a summer 2027 research position.',
      body: `<p>Every island holds one chapter: my resume, a bit about me, four projects, the teams I help run, and a signal tower for getting in touch.</p>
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
      meta: [['Studying', 'Statistical Science, Specialist'], ['School', 'University of Toronto'], ['Graduating', 'May 2028 (expected)'], ['Looking for', 'Summer 2027 research position'], ['Based in', 'Toronto']],
      body: `<p>My coursework covers regression analysis, probability, mathematical statistics, linear algebra and calculus. Outside class I put it to work: a forecasting system for Ontario electricity prices that beat the grid operator’s own forecast, a regression study of E. coli at Toronto’s beaches, a cited search tool over City Council records, and a lecture-notes app that placed 2nd at a hackathon.</p>
             <p>I also run finance and operations for UTMIST, North America’s largest undergraduate ML club, where I built and automated a $50K+ budget across 13 departments.</p>
             <p>Away from the keyboard you’ll find me playing chess or badminton, lifting, or gaming.</p>`,
      tags: ['Python', 'R', 'SQL', 'C++', 'Java', 'JavaScript', 'PyTorch', 'pandas', 'scikit-learn', 'LightGBM', 'statsmodels', 'DuckDB', 'Transformers & LLMs', 'RAG', 'OCR pipelines', 'Postgres', 'pgvector', 'Docker', 'AWS', 'Google Cloud', 'Git']
    },
    {
      id: 'gridcast', kind: 'turbine', section: 'work', live: true,
      title: 'GridCast', sub: 'Machine-learning price forecasting', color: '#2a78d6',
      pos: [110, -150], r: 12, labelY: 24,
      cover: '<path d="M14,70 C40,64 56,40 82,44 C108,48 112,20 136,16 C160,12 172,34 188,30 L188,74 C172,80 160,62 136,66 C112,70 108,86 82,84 C56,82 40,96 14,92 Z" fill="currentColor" opacity=".35"/><polyline points="14,81 48,70 82,64 112,46 136,41 162,50 188,52" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="currentColor"><circle cx="82" cy="64" r="6"/><circle cx="136" cy="41" r="6"/></g>',
      summary: 'A pre-registered study that forecasts tomorrow’s 24 hourly Ontario electricity prices every morning, each with a calibrated range, and scores itself in public.',
      meta: [['Started', 'October 2026'], ['Headline result', '10–23% better than standard benchmarks on a 392-day test year'], ['Methods', 'Quantile regression, conformal prediction, structural-break tests'], ['Built with', 'Python, pandas, LightGBM, scikit-learn, statsmodels, DuckDB, Azure']],
      body: `<p><strong>The result.</strong> On a test year the models had never seen (392 days, including a winter cold snap, scored once with every model frozen six weeks earlier), GridCast’s forecasts were 10–23% more accurate than LEAR, SARIMAX and simply reusing yesterday’s prices. Its 90% ranges caught 90.1% of real prices while being 22–35% narrower, and its median beat the grid operator’s own price forecast by 38%, despite coming out 11 hours earlier.</p>
             <p><strong>How it works.</strong> A Python collector on an Azure server archives every public market report from the grid operator, 13,000+ files so far, and validates them into 12 tables. Point-in-time features (lagged prices, demand, generation, weather forecasts for eight cities) feed LightGBM quantile regression, calibrated with conformalized quantile regression, which predicts 21 quantiles for each of the next day’s 24 hours. Automated tests stop the model from seeing anything published after forecast time.</p>
             <p><strong>Live and in public.</strong> Since October a forecast has gone out every morning before the 10:00 a.m. bid deadline: 52 out of 52 so far, with 89.5% of real prices inside the 90% ranges. The study was pre-registered before any model saw data. Its first finding: Ontario’s 2025 market redesign tripled within-day price swings, more than at any of 48 placebo dates, without moving average prices beyond normal variation.</p>`,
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
      id: 'beaches', kind: 'beach', section: 'work',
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
      id: 'reportback', kind: 'hall', section: 'work',
      title: 'ReportBack TO', sub: 'Did City Hall report back?', color: '#1fa596',
      pos: [28, -112], r: 11, labelY: 18,
      cover: '<g fill="currentColor"><rect x="24" y="22" width="52" height="68" rx="5"/><rect x="124" y="30" width="52" height="68" rx="5"/></g><g fill="rgba(0,0,0,.18)"><rect x="33" y="34" width="34" height="5" rx="2.5"/><rect x="33" y="46" width="28" height="5" rx="2.5"/><rect x="33" y="58" width="34" height="5" rx="2.5"/><rect x="133" y="42" width="34" height="5" rx="2.5"/><rect x="133" y="54" width="22" height="5" rx="2.5"/><rect x="133" y="66" width="34" height="5" rx="2.5"/></g><path d="M80,56 C96,40 104,40 120,56" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M110,50 L120,56 L112,66" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
      summary: 'Toronto City Council often asks staff to report back on something. ReportBack links each request to the report that answered it, so anyone can check whether City Hall followed through.',
      meta: [['Status', 'In progress, since November 2026'], ['Built with', 'Python, Postgres, pgvector'], ['Data', 'Toronto open data']],
      body: `<p>The first phase, the data, is done. ReportBack has loaded 4,395 report-back requests from the City Clerk’s log, 2,818 staff reports split into 23,561 sections, 2,898 agenda items and 46,815 recorded votes, crawled politely at one request a second and fully reproducible.</p>
             <p>From those documents it builds a citation graph of 7,940 links between requests, agenda items and reports. A hand-check of 100 links found 99 correct, and for 95% of the requests the Clerk marks as answered, the answering report cites the original request. Next comes the part you’ll be able to use: plain-language questions with cited answers.</p>
             <p>It describes public records only: it never rates councillors or takes political positions.</p>`,
      tags: ['Data engineering', 'Information retrieval', 'Civic tech', 'Postgres', 'pgvector'],
      links: [
        { label: 'Source on GitHub', href: 'https://github.com/Muhammad-Memon542/reportback-ai' }
      ]
    },
    {
      id: 'leadership', kind: 'observatory', section: 'lab', heading: 'Leadership',
      title: 'The Observatory', sub: 'Leadership and teams', color: '#5d82b0',
      pos: [-98, -72], r: 10, labelY: 14,
      summary: 'The student teams and communities I help run outside class.',
      body: `<ul>
               <li><strong>UTMIST, Finance &amp; Internal Operations Director</strong> (Sep 2026 to now). UTMIST calls itself North America’s largest undergraduate machine-learning club: 2,200+ members, 170+ executives and 24+ design teams. I built the $50K+ budget for all 13 of its departments and automated it in Excel, so every department’s budget feeds one master budget that updates itself. I also run procurement, reimbursements and University funding applications, so the annual ML conference, hackathons and design teams stay funded and on track.</li>
               <li><strong>DeerHacks, Associate</strong> (Sep 2026 to now). I’m helping organize DeerHacks 2027, UTM’s premier hackathon. The 2026 edition brought 500+ hackers and 50+ projects to campus for 36 hours. I coordinate logistics, technical workshops and sponsor relations.</li>
               <li><strong>GenAI Genesis, Media Outreach Director</strong> (Nov 2026 to now). I lead media outreach for Canada’s largest AI hackathon: Instagram, LinkedIn and press for the 2027 edition. The 2026 hackathon drew 800+ hackers competing for $20K in prizes, up from a 39-person first experiment.</li>
               <li><strong>U of T Computer Science Student Council, Logistics Coordinator</strong> (Sep 2025 to Apr 2026). I coordinated 12+ workshops and events reaching 400+ students and aligned timelines, approvals and purchasing across three teams, keeping 95% of events on schedule.</li>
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
    { pos: [46, 34], note: 'Off-duty log: chess (aggressive openings), badminton (aggressive smashes), lifting (aggressively average) and video games.' },
    { pos: [-136, -8], note: 'Lectra went from a blank laptop to a prize-winning prototype in 24 hours. Sleep was not in the training data.' },
    { pos: [166, 22], note: 'Not a single image file out here. The boat and two of the landmarks were modelled in Blender by script, and everything else is generated as the page loads.' },
    { pos: [-52, -152], note: 'DeerHacks packs 500+ hackers and 50+ projects into 36 hours. If you’re one of them, come say hi. Bring snacks.' }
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
          bullets: ['Built the <strong>$50K+</strong> budget for <strong>13</strong> departments of North America’s largest undergrad ML club (<strong>2,200+</strong> members).',
                    'Automated budgeting in <strong>Excel</strong>, rolling <strong>13</strong> department budgets into <strong>1</strong> self-updating master budget.',
                    'Run procurement, reimbursements and funding applications for <strong>170+</strong> executives across <strong>24+</strong> design teams.'] },
        { title: 'Associate Organizer', right: 'Sep 2026 – Present',
          sub: 'DeerHacks, University of Toronto Mississauga', subRight: 'Mississauga, ON',
          bullets: ['Organizing DeerHacks 2027, UTM’s premier hackathon; the 2026 edition drew <strong>500+</strong> hackers and <strong>50+</strong> projects.',
                    'Coordinate logistics, technical workshops and sponsor relations for a <strong>36-hour</strong>, <strong>500+</strong>-hacker event.'] },
        { title: 'Media Outreach Director', right: 'Nov 2026 – Present',
          sub: 'GenAI Genesis, University of Toronto', subRight: 'Toronto, ON',
          bullets: ['Lead media outreach for Canada’s largest AI hackathon (2026 edition: <strong>800+</strong> hackers, <strong>$20K</strong> in prizes).',
                    'Run Instagram, LinkedIn and press campaigns for an event that has grown from <strong>39</strong> to <strong>800+</strong> hackers.'] },
        { title: 'Logistics Coordinator', right: 'Sep 2025 – Apr 2026',
          sub: 'U of T Computer Science Student Council', subRight: 'Toronto, ON',
          bullets: ['Coordinated <strong>12+</strong> technical workshops and events reaching <strong>400+</strong> students over <strong>8</strong> months.',
                    'Kept <strong>95%</strong> of events on schedule by aligning timelines, approvals and purchasing across <strong>3</strong> teams.'] }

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
      { id: 'leadership', line: 'The Observatory! He runs a $50K+ budget for UTMIST, North America’s largest undergrad ML club, and helps run the DeerHacks hackathon.' },
      { id: 'gridcast', line: 'GridCast! It forecasts tomorrow’s Ontario power prices every morning, and on a year it had never seen it beat the grid operator’s own forecast by 38%.' },
      { id: 'beaches', line: 'Beach Water: a regression study of E. coli at 10 Toronto beaches. After heavy rain, steer clear of the river mouths!' },
      { id: 'reportback', line: 'ReportBack TO: when Council asks City Hall to report back, did it? He’s loaded 4,395 requests to find out.' },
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
  colophon: { text: 'Built with Three.js and plain JavaScript, plus a few models scripted in Blender. No framework, no image files.', label: 'Read this site’s source on GitHub', href: 'https://github.com/Muhammad-Memon542/muhammad-memon-portfolio' },
  /* Small jokes for small moments. Each list plays in order, once. */
  fun: {
    radio: 'https://raw.githubusercontent.com/Muhammad-Memon542/GridCast-forecasts/main/latest.json',
    radioSignoff: 'Calibrated, not clairvoyant.',
    horn: [
      '<strong>HOOOONK.</strong>The gulls have filed a noise complaint.',
      '<strong>HOOOONK.</strong>Still nobody on the other boats. Statistically, there are no other boats.',
      '<strong>HOOOONK.</strong>Okay, okay. The horn works. Press H whenever you need to feel heard.'
    ],
    buoy: [
      '<strong>Bonk.</strong>That buoy was well outside your 90% prediction interval.',
      '<strong>Bonk.</strong>One collision. Not statistically significant. Probably.',
      '<strong>Bonk.</strong>That’s an outlier you can’t just drop from the data.',
      '<strong>Bonk.</strong>Sample size of buoys hit: growing. Effect on the buoys: none.',
      '<strong>Bonk.</strong>Even LightGBM needed 25 tries to get it right.'
    ],
    /* the harbour traffic: each boat sails its own loop; bump one and it has something to say */
    ships: [
      { id: 'null', kind: 'yacht', name: 'Null Hypothesis',
        bump: '<strong>Bump.</strong>You hit the <em>Null Hypothesis</em>. Consider it rejected (p < 0.05).' },
      { id: 'bootstrap', kind: 'tug', name: 'Bootstrap',
        bump: '<strong>Clunk.</strong>The tug <em>Bootstrap</em> resampled its route 10,000 times and still ran into you.' },
      { id: 'clt', kind: 'ferry', name: 'Central Limit',
        bump: '<strong>Toot toot.</strong>You bumped the <em>Central Limit</em> ferry. Given enough trips, everything ends up normal.' },
      { id: 'overfit', kind: 'trawler', name: 'Overfit',
        bump: '<strong>Thud.</strong>That was the <em>Overfit</em>. It caught every fish in the training set and none in the test set.' }
    ],
    honkBack: '<strong>Toot!</strong>The <em>{name}</em> honks back. Friendly crew.',
    orca: '<strong>Thunk.</strong>An orca just bumped your boat. They’ve been doing it to sailboats off Spain since 2020. It’s nothing personal.',
    orcaSpotted: '<strong>Orcas off the bow.</strong>A curious pod is coming over for a closer look.',
    duck: '<strong>Quack.</strong>A rubber duck, all the way out here. It’s been debugging alone for weeks.',
    konami: '<strong>Cheat code accepted.</strong>+30 lives. Statistical power unchanged.',
    away: 'Come back aboard! · Muhammad Memon'
  },
  allBottles: 'That’s all four. Thorough people make the best collaborators, so come say hi at the Signal Tower.',
  allIslands: 'A 100% sample, which beats most surveys. Thanks for sailing all the way through.'
};
