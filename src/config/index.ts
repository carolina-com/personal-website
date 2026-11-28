import type { SiteConfig, SiteContent } from "../types";

const SCHOLAR = "https://scholar.google.com/citations?user=epmW-UcAAAAJ&hl=en";
const LINKEDIN = "https://www.linkedin.com/in/annacarolina-garza-9205841a0/";
const scholarSearch = (title: string) =>
  `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;

export const SITE_CONFIG: SiteConfig = {
  title: "AnnaCarolina Garza — Education Research & Cognitive Neuroscience",
  author: "AnnaCarolina Garza",
  description:
    "AnnaCarolina Garza is a Research Associate at Gibson Consulting Group in Austin, Texas, with a background in developmental cognitive neuroscience from The University of Texas at Austin.",
  lang: "en",
  initials: "AG",
  photo: "/annacarolina.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Publications", href: "#publications" },
    { text: "Education", href: "#education" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Google Scholar", href: SCHOLAR },
    { text: "LinkedIn", href: LINKEDIN },
  ],
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "AnnaCarolina Garza",
    specialty: "Education Research & Evaluation",
    affiliation: "Research Associate · Gibson Consulting Group · Austin, TX",
    summary:
      "I help school districts and education agencies make evidence-based decisions. Before Gibson, I spent five years in UT Austin's Developmental Cognitive Neuroscience Lab studying how children's brain networks support learning, including among English learners.",
    ctaHref: SCHOLAR,
    ctaText: "View Google Scholar",
    // TODO: add a public contact email if desired, e.g. email: "name@utexas.edu"
    stats: [
      { label: "Citations", value: "55" },
      { label: "h-index", value: "4" },
      { label: "i10-index", value: "2" },
    ],
  },
  // Role descriptions are drafted from LinkedIn titles/skills, Gibson Consulting
  // Group's published research & evaluation services, and her publications.
  // TODO: have AnnaCarolina review and adjust the bullets.
  experience: [
    {
      company: "Gibson Consulting Group",
      location: "Austin, Texas · Full-time",
      href: "https://www.gibsonconsult.com/",
      roles: [
        {
          position: "Research Associate",
          startDate: "Aug 2025",
          endDate: "Present",
          summary: [
            "Conducts applied educational research and program evaluations for school districts, state education agencies, and other educational organizations.",
            "Cleans, manages, and analyzes large administrative and survey datasets using documented, reproducible workflows.",
            "Helps design surveys, interview guides, and focus-group protocols, and supports multi-site data collection.",
            "Translates findings into technical reports, presentations, and dashboards that education leaders can act on.",
          ],
        },
        {
          position: "Project Coordinator",
          startDate: "Jul 2023",
          endDate: "Sep 2025",
          summary: [
            "Coordinated timelines, deliverables, and client communication across evaluation, research, and performance-review projects for educational clients.",
            "Organized data collection logistics with participating districts, including surveys, interviews, and site visits.",
            "Maintained project trackers and data in Microsoft Excel and prepared written client deliverables.",
          ],
        },
      ],
    },
    {
      company: "Developmental Cognitive Neuroscience Lab, UT Austin",
      location: "Austin, Texas",
      roles: [
        {
          position: "Lab Manager",
          startDate: "Jun 2021",
          endDate: "Jul 2023",
          summary: [
            "Managed day-to-day lab operations, including participant recruitment, scheduling, and research compliance.",
            "Coordinated pediatric MRI data collection with children and adolescents, and co-authored a paper on best practices for it.",
            "Trained and supervised undergraduate research assistants.",
            "Analyzed brain-imaging and academic data, contributing to publications in Cerebral Cortex, Cell Reports, and Mind, Brain, and Education.",
          ],
        },
        {
          position: "Research Assistant",
          startDate: "Jul 2018",
          endDate: "Jun 2021",
          summary: [
            "Supported MRI and behavioral testing sessions with youth participants, plus data entry and processing.",
            "First-authored a Frontiers for Young Minds article explaining the lab's research to young readers.",
          ],
        },
      ],
    },
    {
      company: "Center for Science & Law",
      location: "Houston, Texas",
      roles: [
        {
          position: "Research Fellow",
          startDate: "Sep 2019",
          endDate: "Sep 2020",
          summary: [
            "Supported data analysis at a nonprofit research center working at the intersection of neuroscience and the law.",
          ],
        },
      ],
    },
  ],
  education: [
    {
      credential: "B.S., Neuroscience",
      school: "The University of Texas at Austin",
      dates: "2017 – 2021",
    },
    {
      credential: "Certificate, Forensic Science and Technology",
      school: "The University of Texas at Austin",
    },
  ],
  research: [
    {
      name: "Learning & the bilingual brain",
      summary:
        "How brain connectivity and task-related brain engagement relate to reading, math, and academic performance in English learners.",
    },
    {
      name: "Functional brain networks in youth",
      summary:
        "Mapping resting-state cortical hubs in children and adolescents and how they organize into distinct categories.",
    },
    {
      name: "Pediatric MRI methods",
      summary:
        "Practical considerations for collecting high-quality MRI data with child and adolescent participants.",
    },
    {
      name: "Science communication",
      summary:
        "Explaining neuroscience to young audiences — like how a core set of brain regions helps kids achieve their goals.",
    },
  ],
  publications: [
    {
      title: "Brain connectivity and academic skills in English learners",
      authors:
        "T Nugiel, DV Demeter, ME Mitchell, AC Garza, AE Hernandez, J Juranek, …",
      venue: "Cerebral Cortex 34 (1), bhad414",
      year: 2024,
      citations: 6,
      href: "https://doi.org/10.1093/cercor/bhad414",
    },
    {
      title: "Resting-state cortical hubs in youth organize into four categories",
      authors: "DV Demeter, EM Gordon, T Nugiel, AC Garza, TL Larguinho, JA Church",
      venue: "Cell Reports 42 (5)",
      year: 2023,
      citations: 9,
      href: scholarSearch(
        "Resting-state cortical hubs in youth organize into four categories",
      ),
    },
    {
      title:
        "Brain engagement during a cognitive flexibility task relates to academic performance in English learners",
      authors:
        "T Nugiel, ME Mitchell, DV Demeter, AC Garza, PT Cirino, AE Hernandez, …",
      venue: "Mind, Brain, and Education 17 (2), 149–160",
      year: 2023,
      citations: 19,
      href: scholarSearch(
        "Brain engagement during a cognitive flexibility task relates to academic performance in English learners",
      ),
    },
    {
      title: "Key considerations for child and adolescent MRI data collection",
      authors: "BR Davis, AC Garza, JA Church",
      venue: "Frontiers in Neuroimaging 1, 981947",
      year: 2022,
      citations: 20,
      href: "https://doi.org/10.3389/fnimg.2022.981947",
    },
    {
      title: "A core set of brain regions helps kids achieve their goals",
      authors: "A Garza, A Aizza, J Charoenworawat, J Church",
      venue: "Frontiers for Young Minds 9, 618432",
      year: 2021,
      citations: 1,
      href: "https://doi.org/10.3389/frym.2021.618432",
      note: "First author · written for young readers",
    },
  ],
  about: {
    name: "AnnaCarolina Garza",
    image: "/annacarolina.jpg",
    description: [
      "I'm AnnaCarolina Garza, a Research Associate at Gibson Consulting Group in Austin, where I work on research and evaluation projects for educational organizations.",
      "I earned my B.S. in Neuroscience at The University of Texas at Austin and spent five years in its Developmental Cognitive Neuroscience Lab, first as a research assistant and then as lab manager. That work — studying how the brain networks behind flexible, goal-directed thinking relate to learning for students from diverse language backgrounds — shapes how I approach education research today.",
    ],
    collaborators: [
      {
        name: "Jessica Church Lang",
        role: "Professor of Psychology, UT Austin",
        href: "https://scholar.google.com/citations?user=yepGN30AAAAJ",
      },
      {
        name: "Damion V. Demeter",
        role: "Postdoc, UC San Diego",
        href: "https://scholar.google.com/citations?user=XpV1YycAAAAJ",
      },
      {
        name: "Tehila Nugiel",
        role: "Florida State University",
        href: "https://scholar.google.com/citations?user=ABA8WIIAAAAJ",
      },
    ],
  },
};
