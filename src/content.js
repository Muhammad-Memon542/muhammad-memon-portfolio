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
      body: `<p>Every island holds one chapter: my resume, a bit about me, four things I’ve built, the teams I help run, and a signal tower for getting in touch.</p>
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
      body: `<p>My coursework covers probability, mathematical statistics, linear algebra, multivariable calculus and computer science. Outside class I work on the applied side: a machine-learning system that forecasts Ontario electricity prices, research on energy-efficient model training, AI tools built at hackathons, and a summer with an asset-management team.</p>
             <p>Away from the keyboard you’ll find me playing chess or badminton, lifting, or gaming.</p>`,
      tags: ['Python', 'R', 'SQL', 'C++', 'Java', 'JavaScript', 'PyTorch', 'pandas', 'scikit-learn', 'LightGBM', 'statsmodels', 'DuckDB', 'Transformers & LLMs', 'RAG', 'OCR pipelines', 'Docker', 'AWS', 'Google Cloud', 'Git', 'Bloomberg Terminal']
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
      id: 'efficient-ml', kind: 'crystal', section: 'work',
      title: 'Leaner Models', sub: 'Energy-efficient ML research', color: '#e8962e',
      pos: [124, -46], r: 12, labelY: 17,
      cover: '<polygon points="112,8 60,68 94,68 84,112 140,48 104,48" fill="currentColor"/><polygon points="94,68 84,112 140,48 118,48" fill="rgba(0,0,0,.14)"/>',
      summary: 'Research on how much energy it takes to train and run models, and how to cut it without losing accuracy.',
      meta: [['Role', 'Research contributor'], ['Since', '2025'], ['Built with', 'PyTorch, quantization, pruning']],
      body: `<p>I benchmarked compute and energy trade-offs across six model architectures and found configurations that cut training energy by about 30%.</p>
             <p>I also profiled PyTorch training runs and applied quantization and pruning, which brought inference cost down by about 40% with less than 2% accuracy loss.</p>`,
      tags: ['Model compression', 'Benchmarking', 'Profiling']
    },
    {
      id: 'fund-reporting', kind: 'stack', section: 'work',
      title: 'Fund Reporting', sub: 'NBP Funds internship, 2026', color: '#1fa596',
      pos: [28, -112], r: 11, labelY: 18,
      cover: '<g fill="currentColor"><rect x="48" y="70" width="18" height="36" rx="2"/><rect x="74" y="54" width="18" height="52" rx="2"/><rect x="100" y="62" width="18" height="44" rx="2"/><rect x="126" y="34" width="18" height="72" rx="2"/></g><polyline points="50,52 82,34 108,44 150,14" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
      summary: 'Python automation for an asset-management team’s weekly fund-performance reports.',
      meta: [['Role', 'Asset Management Intern'], ['Company', 'NBP Fund Management Limited'], ['When', 'June to August 2026'], ['Built with', 'Python, Excel, Bloomberg Terminal']],
      body: `<p>Over the summer I supported the investments team with equity research and portfolio analytics across eight mutual-fund products managing $120M in assets.</p>
             <p>I also wrote Python scripts that automated five weekly fund-performance reports, cutting the manual time spent on them by about 70%.</p>`,
      tags: ['Finance', 'Automation', 'Portfolio analytics']
    },
    {
      id: 'leadership', kind: 'observatory', section: 'lab', heading: 'Leadership',
      title: 'The Observatory', sub: 'Leadership and teams', color: '#5d82b0',
      pos: [-98, -72], r: 10, labelY: 14,
      summary: 'The student teams and communities I help run outside class.',
      body: `<ul>
               <li><strong>UTMIST, Finance &amp; Internal Operations Director</strong> (Sep 2026 to now). I manage the budget, financial records and University funding applications for one of U of T’s largest AI/ML student organizations, with 8 departments and 150+ volunteers, and oversee procurement, reimbursements and task tracking so the AI conference, hackathons and 10+ ML project teams stay on schedule.</li>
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
          bullets: ['Relevant Coursework: Probability, Mathematical Statistics, Linear Algebra, Multivariable Calculus, Computer Science',
                    'Research interests: uncertainty quantification, probabilistic forecasting, conformal prediction, efficient machine learning'] }
      ] },
      { title: 'Research & Projects', entries: [
        { title: 'GridCast — Probabilistic Electricity Price Forecasting', tech: 'Python, LightGBM, Azure', right: 'Oct 2026 – Present',
          bullets: ['Pre-registered a four-question study of Ontario’s May 2025 electricity market redesign: hypotheses, splits, metrics and decision rules were fixed before any model saw data.',
                    'Forecast the next day’s 24 hourly prices as 21 calibrated quantiles (LightGBM quantile regression + conformalized quantile regression); on a pre-registered 392-day test year, 10–23% lower CRPS than LEAR, SARIMAX and naive baselines (Holm-adjusted p < 0.001), 90% coverage 90.1%, and 38% lower error than the grid operator’s own forecast.',
                    'Live at <a href="https://gridcast.muhammadmemon.ca" target="_blank" rel="noopener">gridcast.muhammadmemon.ca</a>: 52 consecutive daily forecasts issued before the 10:00 bid deadline and scored out of sample (90% coverage 89.5%), on a leakage-tested pipeline over 13,000+ market reports.',
                    'Showed with placebo-calibrated structural-break tests (48 placebo dates) that the redesign roughly tripled within-day price volatility, while the rise in average price stayed within normal year-to-year variation.'] },
        { title: 'Energy Efficiency in Machine Learning', tech: 'PyTorch, Quantization, Pruning', right: '2025 – Present',
          bullets: ['Benchmarked compute and energy trade-offs across 6 model architectures as a research contributor, identifying configurations that cut training energy by ~30%.',
                    'Profiled PyTorch training runs and applied quantization and pruning, reducing inference cost by ~40% with under 2% accuracy loss.'] },
        { title: 'ReportBack TO — Cited QA over Council Records', tech: 'Postgres, pgvector', right: 'Nov 2026 – Present',
          bullets: ['Building a retrieval system that links Toronto City Council’s report-back directives to the staff reports that answered them (hybrid search, reranking, citation-graph linking, evaluation sets).'] }
      ] },
      { title: 'Experience & Leadership', entries: [
        { title: 'Asset Management Intern', right: 'Jun 2026 – Aug 2026',
          sub: 'NBP Funds (NBP Fund Management Limited)',
          bullets: ['Supported equity research and portfolio analytics across 8 mutual funds ($120M AUM) using Bloomberg Terminal and Excel.',
                    'Built Python scripts that automated fund-performance reporting, cutting manual reporting time by ~70% across 5 weekly reports.'] },
        { title: 'Finance & Internal Operations Director', right: 'Sep 2026 – Present',
          sub: 'University of Toronto Machine Intelligence Student Team (UTMIST)', subRight: 'Toronto, ON',
          bullets: ['Run the budget and operations for one of U of T’s largest AI/ML student groups (150+ volunteers, 10+ ML project teams).'] },
        { title: 'Hackathon and Student Council Organizer', right: 'Sep 2025 – Present',
          sub: 'DeerHacks (UTM MCSS); Computer Science Student Council', subRight: 'Toronto, ON',
          bullets: ['Organize a 36-hour, 300-hacker hackathon and ran logistics for 12+ technical workshops reaching 400+ students.'] }
      ] },
      { title: 'Technical Skills', rows: [
        ['Statistics', 'probabilistic forecasting, quantile regression, conformal prediction, time series, Diebold–Mariano and bootstrap tests'],
        ['Machine Learning', 'PyTorch, scikit-learn, LightGBM, Transformers & LLMs, RAG, quantization and pruning'],
        ['Languages & Tools', 'Python, R, SQL, C++, Java, JavaScript; pandas, statsmodels, DuckDB, Docker, Git, Azure, AWS'],
        ['Awards', '2nd of 30+ teams, EmberHacks 2025 (Lectra, a multimodal lecture-notes pipeline built in 24 hours)']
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
      { id: 'fund-reporting', line: 'A summer at NBP Funds, where his Python scripts cut weekly reporting time by about 70%.' },
      { id: 'gridcast', line: 'GridCast! His pre-registered research forecasts tomorrow’s Ontario power prices every morning, then checks itself against the real ones.' },
      { id: 'efficient-ml', line: 'Leaner Models: research on training ML with less energy. About 30% less, in fact.' },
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
