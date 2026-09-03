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

import dodStemImage from "../../images/DoD STEM Sponsors Student Innovators Through FIRST Robotics.webp"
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
  email: "warhawks2554@gmail.com",
  hackathonUrl: "https://hackjps.org",
}

/** Seasons competed, inclusive of the rookie year. */
export const seasonsCompeted = 2026 - team.rookieYear + 1

// ─────────────────────────────────────────────────────────────
// Routes. `nav` drives the header and the footer.
// ─────────────────────────────────────────────────────────────

export const nav = [
  { label: "Journey", href: "/journey" },
  { label: "Team", href: "/team" },
  { label: "Press", href: "/press" },
  { label: "Sponsors", href: "/#sponsors" },
]

// ─────────────────────────────────────────────────────────────
// Off-site presence. Note there is deliberately NO "main site"
// link — this site is it.
// ─────────────────────────────────────────────────────────────

export const elsewhere: { label: string; href: string }[] = [
  { label: "Hack.JPS", href: "https://hackjps.org" },
  { label: "YouTube", href: "https://www.youtube.com/@warhawksteam2554" },
  { label: "Instagram", href: "https://www.instagram.com/jpsrobotics2554/" },
  { label: "Facebook", href: "https://www.facebook.com/jpsrobotics/" },
  { label: "The Blue Alliance", href: "https://www.thebluealliance.com/team/2554" },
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
    { value: String(seasonsCompeted), label: "Seasons competed", note: "Every year since 2008" },
    { value: "389", label: "Official matches", note: "FIRST Mid-Atlantic district" },
    { value: "4", label: "Subteams", note: "Mechanical, Electrical, Programming, Operations" },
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
  { year: 2026, name: "Gracious Professionalism Award", event: "FMA District Seneca Event" },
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
  { year: 2025, name: "District Event Finalist", event: "FMA District Seneca Event" },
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
  { year: 2022, name: "Excellence in Innovation Award", event: "Altice USA, for VisualEyes" },
  { year: 2022, name: "Excellence in Inspiration Award", event: "Optimum Innovator Awards" },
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
  { year: 2008, name: "Rookie Participation Award", event: "New York City Regional" },
]

/** Awards per season, 2021 → 2026. Derived from `awards`; the hero
 *  charts it, so it is computed rather than hand-typed. */
export const awardsByRecentSeason = [2021, 2022, 2023, 2024, 2025, 2026].map((year) => ({
  year,
  count: awards.filter((a) => a.year === year).length,
}))

// ─────────────────────────────────────────────────────────────
// The journey — what a season actually looks like, and who does
// which part of it. Lives on /journey, not the front page.
// ─────────────────────────────────────────────────────────────

export const journey = {
  summary:
    "FIRST reveals a brand-new game every January. From that moment we have six weeks to go from an empty shop floor to a competition-legal robot — and then a spring of district events to prove it works.",
  phases: [
    {
      title: "Kickoff",
      window: "Week 0",
      blurb:
        "The game drops. The whole team watches the reveal together, reads the rulebook cover to cover, and argues about strategy until we know what the robot has to be good at.",
    },
    {
      title: "Design",
      window: "Weeks 1–2",
      blurb:
        "Prototypes get built out of scrap to answer one question each. What survives becomes CAD, and CAD becomes a parts order.",
    },
    {
      title: "Build",
      window: "Weeks 2–5",
      blurb:
        "Mechanical machines and assembles. Electrical lays out the board and wires it. Programming writes autonomous routines against a robot that does not exist yet.",
    },
    {
      title: "Drive practice",
      window: "Week 6",
      blurb:
        "The robot finally moves. Drivers run cycles until the motions are muscle memory, and everything that breaks under real load gets fixed before it breaks at a competition.",
    },
    {
      title: "Competition",
      window: "March–April",
      blurb:
        "FIRST Mid-Atlantic district events, then the district championship. Between matches the pit crew repairs, iterates, and scouts every other robot on the field.",
    },
  ],
}

export const subteams = [
  {
    name: "Mechanical",
    blurb: "Designs and builds the robot — chassis, drivetrain, mechanisms — and runs the shop.",
    focus: ["Robot Design", "Shop Safety", "CAD", "Field Building"],
  },
  {
    name: "Electrical",
    blurb: "Wires the robot: power distribution, pneumatics, motors, and sensors.",
    focus: ["Board Design", "Power Systems", "Sensors", "Motors"],
  },
  {
    name: "Programming",
    blurb: "Writes the Java that drives it — autonomous, vision, and controls.",
    focus: ["Autonomous", "Vision", "Controls", "Data Analysis"],
  },
  {
    name: "Operations",
    blurb: "Grants, outreach, funding, PR — and this website.",
    focus: ["Grants", "Impact", "Outreach", "Web & PR"],
  },
]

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
    name: "Hack.JPS",
    tag: "Hackathon",
    blurb: "Our annual hackathon — students build and ship a project over one weekend.",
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
    blurb: "An open evening for anyone curious about the team. No experience needed.",
  },
]

// Executive Board 2024–2025, grouped by area.
// Add a photo per person: give any member an `image: "/path.jpg"`.
export const board: {
  group: string
  members: { name: string; role: string; image?: string }[]
}[] = [
  {
    group: "Leadership",
    members: [
      { name: "Shridhar Garg", role: "Build President", image: "/exec_images/shridhar.png" },
      { name: "Medhansh Gada", role: "Build President", image: "/exec_images/medhansh.png" },
      {
        name: "Trisha Panchangmath",
        role: "Administrative President",
        image: "/exec_images/trisha.png",
      },
    ],
  },
  {
    group: "Programming",
    members: [
      { name: "Dhairya Sarvaiya", role: "Programming Captain", image: "/exec_images/dhairya.png" },
      { name: "Rohan Saxena", role: "Programming Captain", image: "/exec_images/rohan.png" },
      {
        name: "Abhinav Senthilkumar",
        role: "Programming Captain",
        image: "/exec_images/abhinav.png",
      },
      { name: "Sarthak Kumar", role: "Programming Captain", image: "/exec_images/sarthak.png" },
    ],
  },
  {
    group: "Mechanical",
    members: [
      { name: "Ishaan Ghai", role: "Mech Captain", image: "/exec_images/ishaan.png" },
      { name: "Shastha Venkatesh", role: "Mech Captain", image: "/exec_images/shastha.png" },
      { name: "Jahnavi Singh", role: "Mech Captain", image: "/exec_images/jahnavi.png" },
      { name: "Dhairya Punatar", role: "Mech Captain", image: "/exec_images/dhairya1.png" },
      { name: "Mandar Padole", role: "Safety Captain", image: "/exec_images/mandar.png" },
    ],
  },
  {
    group: "Electrical",
    members: [
      { name: "Priya Patel", role: "Electrical Captain", image: "/exec_images/priya.png" },
      { name: "Harshil Kakabalia", role: "Electrical Captain", image: "/exec_images/harshil.png" },
      { name: "Olivia Dutta", role: "Electrical Captain", image: "/exec_images/olivia.png" },
    ],
  },
  {
    group: "Operations",
    members: [
      { name: "Namya Purani", role: "Operations Manager", image: "/exec_images/namya.png" },
      // NOTE: listed as "Programming Captain" on the old site under
      // Operations. Confirm the real title before the next edit.
      { name: "Neerav Gupta", role: "Programming Captain", image: "/exec_images/neerav.png" },
      { name: "Prathmesh Ghorpade", role: "Visual Production", image: "/exec_images/prathmesh.png" },
      { name: "Aayushi Juthani", role: "Funding Manager", image: "/exec_images/aayushi.png" },
      { name: "Olivia Dutta", role: "Outreach Coordinator", image: "/exec_images/olivia.png" },
      { name: "Meer Patel", role: "PR Manager", image: "/exec_images/meer.png" },
    ],
  },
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
    blurb: "Cost-effective, reliable internet and television services across the U.S.",
    logo: "/sponsors/optimum.png",
    logoInvert: true,
  },
  {
    name: "Hack Club",
    blurb: "A global community of students who build projects and learn to code together.",
    logo: "/sponsors/hack-club.png",
  },
  {
    name: "GradeScout",
    blurb: "A startup app that helps students stay on top of grades and assignments.",
    logo: "/sponsors/gradescout.png",
    logoInvert: true,
  },
  {
    name: "Kasa Baella Realty",
    blurb: "A real estate agency serving Edison, Colonia, Metuchen, Woodbridge, and Piscataway.",
    logo: "/sponsors/kasa-bella-realty.png",
    logoInvert: true,
  },
  {
    name: "Electronic Technology Society of NJ",
    blurb:
      "Members share an interest in electronics through workshops, seminars, and community projects.",
    logo: "/sponsors/etsnj.png",
    logoInvert: true,
  },
  {
    name: "168 Hibachi Grill Inc.",
    blurb: "Local hibachi restaurant supporting the Warhawks.",
  },
  {
    name: "EMS Marcon",
    blurb: "A proud supporter of Team 2554.",
    // Source art is a photo collage, not a logo — it cannot read at 28px
    // in monochrome. Falls back to the set name until a real mark exists.
    // logo: "/sponsors/ems-marcon.png",
  },
  {
    name: "ValueMate",
    blurb: "A proud supporter of Team 2554.",
  },
]

// ─────────────────────────────────────────────────────────────
// Press. Every item carries a real `href` to the actual article.
// Links verified 2026-09-03. If you add one, open it first.
// ─────────────────────────────────────────────────────────────

export const press: {
  title: string
  outlet: string
  date?: string
  summary: string
  href?: string
  image?: string
}[] = [
  {
    title: "'First' Team 'WarHawks' Creates Device To Help Aid The Blind",
    outlet: "Cheddar News",
    summary:
      "Cheddar's Young Innovators series features Warhawks students Vivek Isukapalli and Priya Abiram and VisualEyes, the AI-powered hat they built to give blind and low-vision users spatial awareness.",
    href: "https://cheddar.com/media/first-team-warhawks-creates-device-to-help-aid-the-blind",
    image: visualEyesImage,
  },
  {
    title: "Award-winning J.P. Stevens High School FIRST Robotics team honored",
    outlet: "Office of Senator Patrick Diegnan",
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
    summary:
      "Optimum's write-up of its Innovator Awards names Team 2554 of Edison, NJ as the Inspiration Award winner.",
    href: "https://www.optimum.com/about-us/news/articles/feature/community/supporting-future-innovation-and-stem",
  },
  {
    title: "DoD STEM Sponsors Student Innovators Through FIRST Robotics",
    outlet: "Department of Defense STEM",
    summary:
      "A DoD STEM feature on teams it sponsors, including the Warhawks and VisualEyes.",
    // NO LINK ON PURPOSE. The original dodstem.us article could not be
    // located — the site has since moved to dowstem.us and its blog
    // archive does not go past 2020. Ask the team for the original URL
    // and paste it here; until then this renders without a link rather
    // than pointing somewhere wrong.
    image: dodStemImage,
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
  impact: "var(--c-about)",
  build: "var(--c-season)",
  events: "var(--c-events)",
  team: "var(--c-team)",
  sponsors: "var(--c-sponsors)",
  press: "var(--c-press)",
  contact: "var(--c-contact)",
  journey: "var(--c-about)",
} as const
