// ─────────────────────────────────────────────────────────────
// Content for Team 2554 "The Warhawks" — John P. Stevens HS.
//
// This IS the team's main site. There is no other site to link to.
// Edit this file to update the site; components read from here.
//
// Competition record and award history are sourced from The Blue
// Alliance (thebluealliance.com/team/2554) and Statbotics, both
// checked 2026-09-03. Press facts are sourced from the linked
// articles themselves.
// ─────────────────────────────────────────────────────────────

import aboutUsImage from "../../images/about_us_image/about_us_front.jpg"
import hackJpsImage from "../../images/HackJPS.jpeg"
import senatorDiegnanImage from "../../images/Office of Senator Patrick Diegnan.png"
import stemDayImage from "../../images/StemDay.jpg"
import visualEyesImage from "../../images/VisualEyes.png"

export const team = {
  number: "2554",
  name: "The Warhawks",
  school: "John P. Stevens High School",
  program: "FIRST Robotics Competition",
  district: "FIRST Mid-Atlantic",
  rookieYear: 2008,
  tagline: "Building tomorrow's engineers today.",
  intro:
    "The Warhawks — John P. Stevens High School's FIRST Robotics team. Every season we design, build, and compete with a brand-new robot.",
  location: "Edison, NJ",
  email: "jpsrobotics@gmail.com",
  hackathonUrl: "https://hackjps.org",
  /** Team photo shown beside the "Who we are" copy in the About section. */
  photo: aboutUsImage as string | null,
}

/** Seasons competed, inclusive of the rookie year. */
export const seasonsCompeted = 2026 - team.rookieYear + 1

// ─────────────────────────────────────────────────────────────
// Routes. `nav` drives the header and the footer.
// ─────────────────────────────────────────────────────────────

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Press", href: "/press" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Gallery", href: "/gallery" },
]

// ─────────────────────────────────────────────────────────────
// Off-site presence. Note there is deliberately NO "main site"
// link — this site is it.
// ─────────────────────────────────────────────────────────────

export const elsewhere: { label: string; href: string }[] = [
  { label: "Hack JPS", href: "https://hackjps.org" },
  { label: "YouTube", href: "https://www.youtube.com/@warhawksteam2554" },
  { label: "Instagram", href: "https://www.instagram.com/jpsrobotics2554/" },
  { label: "Facebook", href: "https://www.facebook.com/jpsrobotics/" },
  {
    label: "The Blue Alliance",
    href: "https://www.thebluealliance.com/team/2554",
  },
]

// ─────────────────────────────────────────────────────────────
// Impact. Every figure here is externally verifiable — either from
// The Blue Alliance's record for 2554, or from the press articles
// linked in `press` below. Do not add a number you cannot source.
// ─────────────────────────────────────────────────────────────

export const impact = {
  headline: "Reach beyond the field.",
  summary:
    "A robot is six weeks of the year. The rest of it we spend getting other people into engineering — running a hackathon, teaching kids to code, and building things that solve real problems for real people.",
  stats: [
    {
      value: "3,500+",
      label: "Students reached",
      note: "Free programming courses, taught worldwide",
    },
    {
      value: String(seasonsCompeted),
      label: "Seasons competed",
      note: "Every year since 2008",
    },
    {
      value: "389",
      label: "Official matches",
      note: "FIRST Mid-Atlantic district",
    },
    {
      value: "4",
      label: "Subteams",
      note: "Mechanical, Electrical, Programming, Operations",
    },
  ],
  /** The one project that best explains why the team exists. */
  spotlight: {
    name: "VisualEyes",
    blurb:
      "An AI-powered wearable that recognises objects out loud for people who are blind or have low vision. It won the team Altice USA's Excellence in Innovation Award and put the Warhawks on national television.",
    href: "https://cheddar.com/media/first-team-warhawks-creates-device-to-help-aid-the-blind",
    image: visualEyesImage,
  },
}

// ─────────────────────────────────────────────────────────────
// Award history, newest first. Sourced from The Blue Alliance
// unless an `outlet` is given (those come from the linked press).
// `awardsByRecentSeason` feeds the hero chart — it must stay in
// sync with this list.
// ─────────────────────────────────────────────────────────────

export const awards: {
  year: number
  name: string
  event: string
  person?: string
}[] = [
  {
    year: 2026,
    name: "Gracious Professionalism Award",
    event: "FMA District Seneca Event",
  },
  {
    year: 2026,
    name: "FIRST Leadership Award Semi-Finalist",
    event: "FMA District Championship",
    person: "Vedanth R.",
  },
  {
    year: 2025,
    name: "Team Sustainability Award sponsored by Dow",
    event: "FMA District Centennial Event",
  },
  {
    year: 2025,
    name: "2nd Place — District Event Finalist",
    event: "FMA District Seneca Event",
  },
  { year: 2025, name: "Quality Award", event: "FMA District Seneca Event" },
  {
    year: 2025,
    name: "FIRST Dean's List Semi-Finalist",
    event: "FMA District Championship",
    person: "Jahnavi S.",
  },
  {
    year: 2023,
    name: "FIRST Dean's List Semi-Finalist",
    event: "FMA District Championship",
    person: "Sai Voruganti",
  },
  {
    year: 2022,
    name: "Excellence in Innovation Award",
    event: "Altice USA, for VisualEyes",
  },
  {
    year: 2022,
    name: "Excellence in Inspiration Award",
    event: "Optimum Innovator Awards",
  },
  { year: 2022, name: "Judges' Award", event: "FMA District Bensalem Event" },
  {
    year: 2021,
    name: "FIRST Innovation Challenge Semi-Finalist",
    event: "presented by Qualcomm",
  },
  {
    year: 2021,
    name: "FIRST Dean's List Finalist",
    event: "FMA District Awards Event",
    person: "Sanmathi Priya Abiram Lakshmi Devi",
  },
  { year: 2009, name: "Website Award", event: "New York City Regional" },
  {
    year: 2008,
    name: "Rookie Participation Award",
    event: "New York City Regional",
  },
]

/** Awards per season, 2021 → 2026. Derived from `awards`; the hero
 *  charts it, so it is computed rather than hand-typed. */
export const awardsByRecentSeason = [2021, 2022, 2023, 2024, 2025, 2026].map(
  (year) => ({
    year,
    count: awards.filter((a) => a.year === year).length,
  })
)

// ─────────────────────────────────────────────────────────────
// Outreach events. Deliberately a short strip on the front page —
// these are things we run, not the headline.
// ─────────────────────────────────────────────────────────────

export const events: {
  name: string
  tag: string
  blurb: string
  href?: string
  image?: string
}[] = [
  {
    name: "Hack JPS",
    tag: "Hackathon",
    blurb:
      "Our annual hackathon — students build and ship a project over one weekend.",
    href: "https://hackjps.org",
    image: hackJpsImage,
  },
  {
    name: "JPS STEM Day",
    tag: "Outreach",
    blurb: "Hands-on demos that put younger students in front of a real robot.",
    image: stemDayImage,
  },
  {
    name: "Video Game Night",
    tag: "Social",
    blurb:
      "An open evening for anyone curious about the team. No experience needed.",
  },
]

// Executive Board 2026–2027, grouped by area.
// Add a photo per person: give any member an `image: "/path.jpg"`.
export const board: {
  group: string
  members: { name: string; role: string; image?: string }[]
}[] = [
  {
    group: "Leadership",
    members: [
      {
        name: "Ishaan",
        image: "/exec_images/ishaan.png",
        role: "Build President",
      },
      {
        name: "Harshil K",
        image: "/exec_images/harshil.png",
        role: "Build President",
      },
      {
        name: "Meer",
        image: "/exec_images/meer.png",
        role: "Operations President",
      },
    ],
  },
  {
    group: "Mechanical",
    members: [
      {
        name: "Shastha",
        image: "/exec_images/shastha.png",
        role: "Mechanical Captain",
      },
      {
        name: "Dhairya P",
        image: "/exec_images/dhairya.png",
        role: "Mechanical Captain",
      },
      {
        name: "Asad",
        role: "Mechanical Captain",
      },
      {
        name: "Vivek",
        role: "Mechanical Captain",
      },
    ],
  },
  {
    group: "Field Design, Safety & Organization",
    members: [
      {
        name: "Mandar Padole",
        image: "/exec_images/mandar.png",
        role: "Field Design Captain",
      },
      {
        name: "Kaushik C",
        role: "Field Design Captain",
      },
      {
        name: "Arjun",
        role: "Safety & Organization Captain",
      },
    ],
  },
  {
    group: "Electrical",
    members: [
      {
        name: "Olivia",
        image: "/exec_images/olivia.png",
        role: "Electrical Captain",
      },
      {
        name: "Advik",
        role: "Electrical Captain",
      },
      {
        name: "Advait",
        role: "Electrical Captain",
      },
      {
        name: "Ahaan",
        role: "Electrical Captain",
      },
    ],
  },
  {
    group: "Programming",
    members: [
      {
        name: "Sarthak",
        image: "/exec_images/sarthak.png",
        role: "Programming Captain",
      },
      {
        name: "Kriday",
        role: "Programming Captain",
      },
    ],
  },
  {
    group: "Operations",
    members: [
      {
        name: "Aryan",
        role: "Operations Programming Manager",
      },
      {
        name: "Prathmesh",
        image: "/exec_images/prathmesh.png",
        role: "Director of Visuals Production",
      },
      {
        name: "Olivia",
        image: "/exec_images/olivia.png",
        role: "Funding Manager",
      },
      {
        name: "Ibrahim Ahmad",
        role: "Operations Manager",
      },
      {
        name: "Arya Vora",
        role: "PR Manager",
      },
      {
        name: "Aadi",
        role: "Mentoring Liaison",
      },
    ],
  },
]

export const legacyPresidents: { year: string; names: string }[] = [
  { year: "2025", names: "Aditya Saini, Adi Chawathe, Anumeha Haldar" },
  { year: "2024", names: "Sai Voruganti, Krishan Trikha, Naishadh Patel" },
  { year: "2023", names: "Nazmin Abbasi & Vivek Isukapalli" },
  { year: "2022", names: "Vian Miranda, Priya Abiram, Soham Chawathe" },
  { year: "2021", names: "Ahnaf Rahim, Shivan Mukherjee, Shicharan K.S." },
  { year: "2020", names: "Himani Vaid & Jeevanatham Murugan" },
  { year: "2019", names: "Vipul, Neeraj" },
  { year: "2018", names: "Samarth, Kevin" },
  { year: "2017", names: "Samarth, Daniel" },
  { year: "2016", names: "Adam, Eric" },
  { year: "2015", names: "Mandev, Susan" },
  { year: "2014", names: "Sam Mao, Nikki Huang" },
]

/**
 * `logoInvert` handles mixed-polarity source art. These logos ship with
 * baked-in backgrounds: most are dark marks on white, one is a dark mark
 * on transparency, one is light-on-red. Inverting the dark-on-light ones
 * turns their background near-black (so it vanishes into the page) and
 * their mark light. Set it per logo — there is no filter that is correct
 * for all of them at once.
 */
export const sponsors: {
  name: string
  blurb: string
  logo?: string
  logoInvert?: boolean
}[] = [
  {
    name: "Optimum",
    blurb:
      "Cost-effective, reliable internet and television services across the U.S.",
    logo: "/sponsor-logos/optimum.png",
    logoInvert: true,
  },
  {
    name: "Hack Club",
    blurb:
      "A global community of students who build projects and learn to code together.",
    // Color flag on transparency — red reads on the dark page as-is.
    // Renamed from hack-club.png when the color art replaced the black
    // flag, so browsers can't serve the stale cached mark.
    logo: "/sponsor-logos/hack-club-flag.png",
  },
  {
    name: "GradeScout",
    blurb:
      "A startup app that helps students stay on top of grades and assignments.",
    logo: "/sponsor-logos/gradescout.png",
  },
  {
    name: "Kasa Baella Realty",
    blurb:
      "A real estate agency serving Edison, Colonia, Metuchen, Woodbridge, and Piscataway.",
    logo: "/sponsor-logos/kasa-bella-realty.png",
    logoInvert: true,
  },
  {
    name: "Electronic Technology Society of NJ",
    blurb:
      "Members share an interest in electronics through workshops, seminars, and community projects.",
    logo: "/sponsor-logos/etsnj.png",
  },
  {
    name: "True Edu",
    blurb:
      "An education company backing the Warhawks' build season.",
    // Colour shield emblem on transparency — reads on the dark page
    // as-is, so no invert.
    logo: "/sponsor-logos/true-edu.avif",
  },
  {
    name: "Picatinny STEM",
    blurb:
      "The STEM outreach program at Picatinny Arsenal, the U.S. Army's armaments research center in New Jersey.",
    // No logo art yet. Drop one in public/sponsor-logos/ and set `logo`.
  },
  {
    name: "168 Hibachi Grill Inc.",
    blurb:
      "A hibachi restaurant cooking teppanyaki-style Japanese food for Edison and the surrounding towns.",
  },
  {
    name: "EMS Marcon",
    blurb:
      "A Rahway, NJ marine automation company that has built cargo-control and engine-room systems for ships since 1978.",
    // Source art is a photo collage, not a logo — it cannot read at 28px
    // in monochrome. Falls back to the set name until a real mark exists.
    // logo: "/sponsor-logos/ems-marcon.png",
  },
  {
    name: "ValueMate",
    blurb: "A local business backing the Warhawks' build season.",
  },
]

// ─────────────────────────────────────────────────────────────
// Sponsorship. Every word below is transcribed from the team's own
// 2025-2026 Sponsorship Packet (public/sponsorship-packet.pdf) — the
// tiers, the dollar ranges, and the benefits are the packet's, not
// the site's. If the packet is reissued, replace the PDF and edit
// these tiers to match it; the two must never disagree, because a
// sponsor will read both.
//
// `contactEmail` is the marketing address the packet itself gives for
// confirming sponsorship, which is deliberately not `team.email`.
// ─────────────────────────────────────────────────────────────

export const sponsorship = {
  packetUrl: "/sponsorship-packet.pdf",
  packetSeason: "2025-2026",
  packetPages: 4,
  contactEmail: "jpsroboticsmarketing@gmail.com",
  /**
   * Each tier is additive: it carries everything the tier above it in
   * this list does, so `adds` lists only what is new at that level.
   * The card copy says "plus everything before it" rather than
   * repeating benefits six times.
   */
  tiers: [
    {
      name: "Friend",
      range: "$50-$99",
      adds: ["Name or logo on the team website"],
    },
    {
      name: "Supporter",
      range: "$100-$299",
      adds: [
        "Website logo links back to your site",
        "Logo on promotional materials and social media",
        "Opt-in: a flyer for your customers showing you support local STEM",
      ],
    },
    {
      name: "Bronze",
      range: "$300-$499",
      adds: [
        "Logo displayed on the robot",
        "A blurb about your organisation on the website",
        "Logo on the poster in our pit at competitions",
      ],
    },
    {
      name: "Silver",
      range: "$500-$999",
      adds: [
        "Logo on official team uniforms and merchandise",
        "Logo and supporter info on the pit display slideshow",
      ],
    },
    {
      name: "Gold",
      range: "$1,000-$2,999",
      adds: [
        "A dedicated video on our YouTube channel and social media",
        "Verbal mention at every outreach event",
      ],
    },
    {
      name: "Platinum",
      range: "$3,000+",
      adds: [
        "Logo and link on the website homepage, not just the sponsor list",
        "Your product and support described in detail at outreach events",
        "Opt-in: send us a banner to display at events",
      ],
    },
  ],
  /** Straight from the packet — non-cash help counts. */
  inKindNote:
    "Non-monetary contributions count too. If your organisation would rather give materials, machining, or expertise, tell us — it may qualify for a higher sponsorship level.",
}

// ─────────────────────────────────────────────────────────────
// Press. Every item carries a real `href` to the actual article.
// Links verified 2026-09-03. If you add one, open it first.
// ─────────────────────────────────────────────────────────────

export const press: {
  title: string
  outlet: string
  /** Year of publication. Drives the year grouping on /press; an
   *  item without one is listed last under "Undated". */
  year?: number
  date?: string
  summary: string
  href?: string
  image?: string
}[] = [
  {
    title: "Code4Hope Hosts \"Hack to Business\" Workshop at HackJPS 2025",
    outlet: "Code4Hope",
    year: 2025,
    date: "June 17, 2025",
    summary:
      "Code4Hope sponsored, mentored, and ran a \"Hack to Business\" workshop at HackJPS 2025, the Warhawks' two-day hackathon for high school students, and credits Team 2554 for the chance to teach local youth what goes into a project beyond the code.",
    href: "https://blogs.code4hope.net/blog/code4hope-at-hackjps",
  },
  {
    title: "'First' Team 'WarHawks' Creates Device To Help Aid The Blind",
    outlet: "Cheddar News",
    year: 2022, // VisualEyes' season; the Diegnan piece (May 2022) cites this segment
    summary:
      "Cheddar's Young Innovators series features Warhawks students Vivek Isukapalli and Priya Abiram and VisualEyes, the AI-powered hat they built to give blind and low-vision users spatial awareness.",
    href: "https://cheddar.com/media/first-team-warhawks-creates-device-to-help-aid-the-blind",
    image: visualEyesImage,
  },
  {
    title: "Award-winning J.P. Stevens High School FIRST Robotics team honored",
    outlet: "Office of Senator Patrick Diegnan",
    year: 2022,
    date: "May 2, 2022",
    summary:
      "State Senator Patrick Diegnan Jr. and Assemblymen Robert Karabinchak and Sterley Stanley recognise the Warhawks for VisualEyes and for programming courses that reached nearly 3,500 students worldwide. Originally reported by TAPinto Edison.",
    href: "https://senatordiegnancom.wordpress.com/2022/05/02/award-winning-j-p-stevens-high-school-first-robotics-team-honored/",
    // The same piece also runs at TAPinto Edison, which is where it was
    // first published. Listed once rather than twice — two cards under an
    // identical headline read as a bug, not as two outlets:
    // https://www.tapinto.net/towns/edison/sections/education/articles/award-winning-j-p-stevens-high-school-first-robotics-team-honored
    image: senatorDiegnanImage,
  },
  {
    title: "Supporting the Future of Innovation and STEM",
    outlet: "Optimum (Altice USA)",
    year: 2022,
    date: "May 6, 2022",
    summary:
      "Optimum's write-up of its Innovator Awards names Team 2554 of Edison, NJ as the Inspiration Award winner.",
    href: "https://www.optimum.com/about-us/news/articles/feature/community/supporting-future-innovation-and-stem",
  },
]

// ─────────────────────────────────────────────────────────────
// Robot spec sheet.
//
// ⚠ EMPTY ON PURPOSE. The previous values here (118 lb, 4.8 s cycle,
// 14,208 lines of code) were invented placeholders and were being
// rendered on the front page as fact. Fill these in with the real
// machine's figures and they will appear; leave one `null` and that
// card is simply not rendered. Nothing fabricated ships.
// ─────────────────────────────────────────────────────────────

export const robot: {
  /** e.g. "Sentinel" or "2027 competition robot". Shown as the photo's
   *  caption. Leave null and the caption row is not rendered at all —
   *  do NOT put a game title here. A hard-coded game name is what made
   *  the old Season section go stale the moment the season ended. */
  name: string | null
  photo: string | null
  specs: { label: string; value: string }[]
} = {
  name: null,
  photo: null,
  specs: [
    // { label: "Drivetrain", value: "Swerve" },
    // { label: "Weight", value: "118 lb" },
    // { label: "Top speed", value: "16.2 ft/s" },
    // { label: "Language", value: "Java" },
  ],
}

// ─────────────────────────────────────────────────────────────
// Section accents. One green family, separated by lightness.
// Used ONLY on the index numeral, its rule, and small marks.
// ─────────────────────────────────────────────────────────────

export const sectionColor = {
  about: "var(--c-about)",
  impact: "var(--c-about)",
  build: "var(--c-season)",
  events: "var(--c-events)",
  team: "var(--c-team)",
  sponsors: "var(--c-sponsors)",
  press: "var(--c-press)",
  contact: "var(--c-contact)",
} as const
