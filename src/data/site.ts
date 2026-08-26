// ─────────────────────────────────────────────────────────────
// Content for Team 2554 "The Warhawks" — John P. Stevens HS.
// Sourced from jpsrobotics2554.org. Edit here to update the site.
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
  tagline: "Building tomorrow's engineers today.",
  intro:
    "The Warhawks — John P. Stevens High School's FIRST Robotics team. Every season we design, build, and compete with a brand-new robot.",
  location: "Edison, NJ",
  email: "warhawks2554@gmail.com",
  siteUrl: "https://jpsrobotics2554.org",
  sponsorshipPacketUrl: "https://jpsrobotics2554.org/sponsors",
  hackathonUrl: "https://hackjps.org",
}

export const nav = [
  { label: "About", href: "#about" },
  { label: "Season", href: "#season" },
  { label: "Team", href: "#team" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Contact", href: "#contact" },
]

export const stats = [
  { value: "10+", label: "Years of innovation" },
  { value: "4", label: "Subteams" },
  { value: "#2554", label: "FRC team" },
  { value: "1", label: "Shared vision" },
]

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

export const season = {
  year: "2025 – 2026",
  name: "REBUILT",
  presenter: "presented by Haas",
  reveal: "January 10, 2026",
  summary:
    "In REBUILT, FIRST Robotics Competition teams use engineering skills to re-imagine the past. Every artifact we uncover holds a story — each tool, innovation, and work of art connects us to the people and ideas that came before us.",
  facts: [
    { label: "Game", value: "REBUILT" },
    { label: "Presented by", value: "Haas" },
    { label: "Season", value: "2025 – 2026" },
    { label: "Kickoff reveal", value: "Jan 10, 2026" },
  ],
}

export const events: {
  name: string
  blurb: string
  href?: string
  image?: string
}[] = [
  {
    name: "JPS STEM Day",
    blurb:
      "Explore the exciting world of STEM through interactive demonstrations and hands-on activities.",
    image: stemDayImage,
  },
  {
    name: "Hack.JPS '25",
    blurb:
      "Our annual hackathon where students collaborate and innovate to solve real-world problems.",
    href: "https://hackjps.org",
    image: hackJpsImage,
  },
  {
    name: "Video Game Night",
    blurb:
      "An evening of gaming and fun — connect with fellow tech enthusiasts and enjoy some competitive gaming.",
  },
]

// Executive Board 2024–2025, grouped by area.
// Add a photo per person later: give any member an `image: "/path.jpg"`.
export const board: {
  group: string
  members: { name: string; role: string; image?: string }[]
}[] = [
  {
    group: "Leadership",
    members: [
      { name: "Shridhar Garg", role: "Build President", image: "/exec_images/shridhar.png" },
      { name: "Medhansh Gada", role: "Build President", image: "/exec_images/medhansh.png" },
      { name: "Trisha Panchangmath", role: "Administrative President", image: "/exec_images/trisha.png" },
    ],
  },
  {
    group: "Programming",
    members: [
      { name: "Dhairya Sarvaiya", role: "Programming Captain", image: "/exec_images/dhairya.png" },
      { name: "Rohan Saxena", role: "Programming Captain", image: "/exec_images/rohan.png" },
      { name: "Abhinav Senthilkumar", role: "Programming Captain", image: "/exec_images/abhinav.png" },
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
    blurb:
      "A real estate agency serving Edison, Colonia, Metuchen, Woodbridge, and Piscataway.",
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

export const press: { title: string; outlet: string; image?: string }[] = [
  {
    title: "'First' Team 'WarHawks' Creates Device To Help Aid The Blind",
    outlet: "Cheddar News",
    image: visualEyesImage,
  },
  {
    title: "Award-winning J.P. Stevens High School FIRST Robotics team honored",
    outlet: "Office of Senator Patrick Diegnan",
    image: senatorDiegnanImage,
  },
  {
    title: "DoD STEM Sponsors Student Innovators Through FIRST Robotics",
    outlet: "Department of Defense STEM",
    image: dodStemImage,
  },
]

// ─────────────────────────────────────────────────────────────
// Robot spec sheet — the hero cards read from here.
//
// ⚠ PLACEHOLDER VALUES. Replace every number below with the real
// machine's figures. Nothing here needs an external lookup — the
// team built the robot, so these are all known internally.
// Tracked as E11 in the design doc.
// ─────────────────────────────────────────────────────────────

export const robot = {
  drivetrain: { type: "Swerve", modules: 4, of: 8, topSpeed: "16.2 ft/s" },
  weight: { lb: 118, limitLb: 125 },
  cycle: { sec: 4.8, deltaSec: -1.2, history: [92, 80, 71, 60, 50, 39] },
  code: { lines: 14208, language: "Java", trend: [58, 52, 44, 40, 26, 18, 6] },
  board: { members: 21, groups: 5 },
} as const

// ─────────────────────────────────────────────────────────────
// Section accents. One green family, separated by lightness.
// Used ONLY on the index numeral, its rule, and small marks.
// ─────────────────────────────────────────────────────────────

export const sectionColor = {
  about: "var(--c-about)",
  season: "var(--c-season)",
  events: "var(--c-events)",
  team: "var(--c-team)",
  sponsors: "var(--c-sponsors)",
  press: "var(--c-press)",
  contact: "var(--c-contact)",
} as const
