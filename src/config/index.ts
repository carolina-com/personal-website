import type { SiteConfig, SiteContent } from "../types";

const SCHOLAR = "https://scholar.google.com/citations?user=epmW-UcAAAAJ&hl=en";
const LINKEDIN = "https://www.linkedin.com/in/annacarolina-garza-9205841a0/";
const scholarSearch = (title: string) =>
  `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;

export const SITE_CONFIG: SiteConfig = {
  title: "AnnaCarolina Garza — Developmental Cognitive Neuroscience",
  author: "AnnaCarolina Garza",
  description:
    "AnnaCarolina Garza is a researcher at The University of Texas at Austin studying how the developing brain supports learning, using MRI in children and adolescents.",
  lang: "en",
  initials: "AG",
  navLinks: [
    { text: "Research", href: "#research" },
    { text: "Publications", href: "#publications" },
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
    specialty: "Developmental Cognitive Neuroscience",
    affiliation: "The University of Texas at Austin",
    summary:
      "I study how brain networks in children and adolescents support goal-directed behavior and academic learning, including among English learners, using functional and resting-state MRI.",
    ctaHref: SCHOLAR,
    ctaText: "View Google Scholar",
    // TODO: add a public contact email if desired, e.g. email: "name@utexas.edu"
    stats: [
      { label: "Citations", value: "55" },
      { label: "h-index", value: "4" },
      { label: "i10-index", value: "2" },
    ],
  },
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
    // TODO: replace with details from LinkedIn (education, positions, interests).
    description: [
      "I'm AnnaCarolina Garza, a researcher at The University of Texas at Austin working in developmental cognitive neuroscience.",
      "My work brings together brain imaging and educational outcomes — asking how the networks that support flexible, goal-directed thinking develop across childhood and adolescence, and how they relate to learning for students from diverse language backgrounds.",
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
