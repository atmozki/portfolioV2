/* ============================================================
   PORTFOLIO CONTENT: edit this one file to change the site.
   ============================================================ */
import melbourneImg from './assets/work/melbourne-on-foot.png'
import goldefiImg from './assets/work/goldefi.jpg'
import mbtiImg from './assets/work/mbti.jpg'
import crtImg from './assets/work/crt.jpg'
import riceImg from './assets/work/rice.jpg'

export const content = {
  person: {
    name: 'Dennis Jojo Kuriakose',
    nameLines: ['Dennis Jojo', 'Kuriakose'], // how the hero splits the name
    role: 'Data Science',
    tagline: 'Making data make sense.',
    location: 'Melbourne, Australia',
    available: true,
  },

  links: {
    email: 'dennisjojok@gmail.com',
    github: 'https://github.com/atmozki',
    linkedin: 'https://www.linkedin.com/in/dennisjk/',
    resume: './resume.html', // résumé with a direct PDF download
    // display URL shown on the resume sheet; update alongside VITE_SITE_URL in .env
    site: 'dennisjojok.com',
  },

  heroIntro:
    'I’m a Melbourne-based data science graduate. I build data pipelines, forecast demand and turn the results into dashboards people can use.',

  /* skills strip that scrolls between hero and about */
  marquee: [
    'Machine Learning',
    'Statistical Modelling',
    'Python',
    'SQL',
    'Data Visualisation',
    'Forecasting',
    'Data Engineering',
  ],

  about: {
    /* the big serif lead sentence */
    lead: 'How busy will this corner of Melbourne be at five next Friday?',
    paragraphs: [
      'Working in retail and warehouses while studying gave me a feel for how much the timing of a rush matters. In Melbourne on Foot, I used the city’s pedestrian sensors to put a number on that question.',
      'I studied computer science engineering in Kerala, India, before completing a Master of Data Science at Deakin University in Melbourne. I enjoy the quiet work behind a useful chart, from finding gaps in a dataset to checking whether a forecast beats a simple guess.',
    ],
    /* hairline definition rows beside the text */
    facts: [
      { label: 'Location', value: 'Melbourne, AU' },
      { label: 'Education', value: 'M.DataSc, Deakin University' },
      { label: 'Languages', value: 'English · Hindi · Malayalam · Japanese (conversational)' },
      { label: 'Status', value: 'Open to data roles' },
    ],
    skills: [
      { group: 'Data & ML', items: ['Python', 'SQL', 'R', 'pandas', 'LightGBM', 'scikit-learn'] },
      { group: 'Engineering', items: ['DuckDB', 'dbt', 'Git & GitHub Actions', 'Linux', 'Shell scripting'] },
      { group: 'Visualisation & web', items: ['Streamlit', 'Plotly', 'Jupyter', 'React', 'HTML & CSS'] },
    ],
  },

  /* selected work: rows link to `href`.
     Order matters: strongest data-science signal first. */
  works: [
    {
      title: 'Melbourne on Foot',
      kind: 'Data engineering + ML',
      year: '2026',
      desc: 'I built a weekly pipeline that forecasts pedestrian traffic across Melbourne’s CBD, hour by hour, up to seven days ahead.',
      tags: ['Python', 'DuckDB', 'dbt', 'LightGBM', 'Streamlit', 'GitHub Actions'],
      href: import.meta.env.VITE_DASHBOARD_URL || 'https://melbourne-on-foot-atmozki.streamlit.app',
      source: 'https://github.com/atmozki/melbourne-on-foot',
      study: './melbourne.html',
      points: [
        'Automated weekly ingestion, dbt tests and LightGBM retraining with GitHub Actions. Published hourly forecasts for 99 active locations in December 2026.',
        'Reduced weighted absolute percentage error by 16.3% against a same-hour, previous-week baseline across 55,508 hourly observations in a four-week backtest ending 19 Dec 2026.',
      ],
      cta: 'Dashboard',
      img: melbourneImg,
    },
    {
      title: 'MBTI Personality Predictor',
      kind: 'Machine learning',
      year: '2023',
      desc: 'Streamlit web app that predicts your MBTI personality type from free text, at ~70% accuracy.',
      tags: ['Python', 'ML', 'Streamlit'],
      href: 'https://github.com/atmozki/Personality-Predictor',
      cta: 'View the code',
      img: mbtiImg,
    },
    {
      title: 'GoldeFi: Unified Gold Protocol',
      kind: 'Published research',
      year: '2023',
      desc: 'Co-authored paper on a unified gold-backed DeFi protocol, published in IRJMETS.',
      tags: ['Research', 'Blockchain', 'Co-author'],
      href: 'https://www.doi.org/10.56726/IRJMETS42226',
      cta: 'Read the paper',
      img: goldefiImg,
    },
    {
      title: 'CRT Terminal Portfolio',
      personal: true,
      kind: 'Web experiment',
      year: '2023',
      desc: 'A portfolio concept styled as a retro CRT terminal, scanlines and phosphor glow included.',
      tags: ['JavaScript', 'CSS', 'Retro UI'],
      href: 'https://github.com/atmozki/CRT-terminal-portfolio',
      cta: 'View the code',
      img: crtImg,
    },
    {
      title: 'bspwm Rice & Dotfiles',
      personal: true,
      kind: 'Linux craft',
      year: '2022–23',
      desc: 'My Linux desktop, configured down to the pixel with bspwm, polybar and picom.',
      tags: ['Linux', 'Shell', 'bspwm'],
      href: 'https://github.com/atmozki/bspwmrice',
      cta: 'View the configs',
      img: riceImg,
    },
  ],

  education: [
    {
      degree: 'Master of Data Science',
      school: 'Deakin University',
      place: 'Melbourne, Australia',
      period: '2024–2026',
    },
    {
      degree: 'B.Tech, Computer Science & Engineering',
      school: 'Saintgits College of Engineering, APJ Abdul Kalam Technological University',
      place: 'Kerala, India',
      period: '2019–2023',
      note: 'Minor in Robotics & Automation · First Class',
    },
  ],

  certifications: [
    { name: 'Fundamentals of Deep Learning', org: 'NVIDIA Deep Learning Institute', year: '2021' },
    { name: 'AWS Foundational & Architecting', org: 'Ethnus', year: '2023' },
    { name: 'Problem Solving Through Programming in C', org: 'IIT Kharagpur (NPTEL)', year: '2021' },
    { name: 'IELTS, overall band 8.0', org: 'British Council', year: '2023' },
  ],

  contact: {
    heading: 'Let’s make data make sense.',
    blurb:
      'I’m looking for graduate data science and analyst roles, and I’m always up for talking shop. My inbox is open.',
  },

  /* ---- resume page (resume.html) ---- */
  resume: {
    summary: 'Melbourne-based data science graduate with a background in computer science engineering. I build Python and SQL pipelines, test forecasting models and share results through interactive dashboards. Seeking a graduate data science or analyst role.',
    experience: [
      {
        role: 'Team Member, Fresh Convenience',
        org: 'Woolworths',
        place: 'Melbourne',
        period: '2025–present',
        points: [
          'Stock and customer service duties in a high-volume supermarket.',
        ],
      },
      {
        role: 'Retail & Warehouse Roles',
        org: 'Various employers',
        place: 'Melbourne',
        period: '2024–2025',
        points: [
          'Retail associate, production assistant and crew roles held while completing my master’s degree.',
        ],
      },
    ],
    languages: ['English (fluent)', 'Hindi (fluent)', 'Malayalam (fluent)'],
  },
}
