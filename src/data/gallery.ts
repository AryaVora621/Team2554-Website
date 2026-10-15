// ─────────────────────────────────────────────────────────────
// Gallery. Ported 1:1 from the team's previous site (its
// app/gallery/page.tsx image list) — same captions and categories.
// Dates come from each photo's EXIF capture date (all 2025); the old
// site's 2023–2024 labels were wrong. pep-rally.jpg has no EXIF; the
// team dates it March 2024, the only photo from before 2025. The one
// omission: the about_us_front team photo, which the About section
// already features.
// Add a photo: drop the file in public/gallery/ and add one entry.
// ─────────────────────────────────────────────────────────────

export type GalleryImage = {
  id: number
  src: string
  alt: string
  caption: string
  date: string
  year: number
  month: number
  category: string
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/gallery/build-season.jpg",
    alt: "Build Season",
    caption: "Students working together during build season",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 2,
    src: "/gallery/team-meeting.jpg",
    alt: "Team Meeting",
    caption: "Weekly strategy meeting with all subteams",
    date: "January 2025",
    year: 2025,
    month: 1,
    category: "Team",
  },
  {
    id: 3,
    src: "/gallery/workshop.jpg",
    alt: "Team Workshop",
    caption: "Working on the robot's mechanical systems",
    date: "January 2025",
    year: 2025,
    month: 1,
    category: "Workshop",
  },
  {
    id: 4,
    src: "/gallery/outreach.jpg",
    alt: "Outreach Event",
    caption: "Team 2554 at the local STEM fair inspiring future engineers",
    date: "June 2025",
    year: 2025,
    month: 6,
    category: "Outreach",
  },
  {
    id: 5,
    src: "/gallery/pep-rally.jpg",
    alt: "JPS Spring Pep Rally",
    caption: "Showing off our robot at the JPS spring pep rally",
    date: "March 2024",
    year: 2024,
    month: 3,
    category: "Outreach",
  },
  {
    id: 6,
    src: "/gallery/hackjps.jpg",
    alt: "Hack JPS",
    caption: "Our annual hackathon where students collaborate and innovate",
    date: "June 2025",
    year: 2025,
    month: 6,
    category: "Outreach",
  },
  {
    id: 7,
    src: "/gallery/lehigh-competition.jpg",
    alt: "Lehigh Competition",
    caption: "Competing at Lehigh University",
    date: "April 2025",
    year: 2025,
    month: 4,
    category: "Competition",
  },
  {
    id: 8,
    src: "/gallery/mechanical-work.jpg",
    alt: "Mechanical Team",
    caption: "Mechanical team working on robot design",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 9,
    src: "/gallery/electrical-work.jpg",
    alt: "Electrical Team",
    caption: "Electrical team organizing the electrical board",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 10,
    src: "/gallery/programming-work-1.jpg",
    alt: "Programming Team",
    caption: "Programming team developing robot code",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 11,
    src: "/gallery/programming-work-2.jpg",
    alt: "Programming Team Work",
    caption: "Students working on autonomous routines",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 12,
    src: "/gallery/programming-work-3.jpg",
    alt: "Programming Session",
    caption: "Collaborative programming session",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
]
