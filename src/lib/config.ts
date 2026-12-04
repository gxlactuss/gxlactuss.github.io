export const site = {
  name: "Mohit Samant",
  // Used for <title>, OG tags and canonical URLs.
  url: "https://mohitsamant.me",
  description: "Mohit Samant - iOS app developer & CSE student at KJSIT, I make iOS apps and ML models",
  role: "iOS developer · CSE student at KJSIT",
  intro:
    "I build native apps for iPhone and Mac, and ML models on the side. Most of them started as something that bugged me in my own life. I also fix bugs in open source iOS apps like Firefox and OneBusAway, and I like competitive programming too.",
  /** Phrases in `intro` shown in full ink against the muted rest. */
  introHighlights: ["native apps", "ML models", "open source", "competitive programming"],
  location: "India",
  timeZone: "Asia/Kolkata",
  email: "mohitsamant1487@gmail.com",
  github: "gxlactuss",
  linkedin: "mohit-samant-7a76302ba",
  x: "Gxlactuss",
  leetcode: "gxlactus",
  /** Repo with the solutions, and a solved count table in its README. */
  solutions: "gxlactuss/Leetcode",
} as const;

export const socials = [
  { label: "GitHub", icon: "github", href: `https://github.com/${site.github}` },
  { label: "LinkedIn", icon: "linkedin", href: `https://www.linkedin.com/in/${site.linkedin}/` },
  { label: "X", icon: "x", href: `https://x.com/${site.x}` },
] as const;

/** Section ids, in page order. The dock and the section headers both read this. */
export const sections = [
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "open-source", label: "Open source" },
  { id: "contests", label: "Contests" },
  { id: "guestbook", label: "Guestbook" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export type Project = {
  slug: string;
  title: string;
  status: "shipped" | "building";
  /** The one line on the card. */
  summary: string;
  /** Longer copy for the expanded view. One string per paragraph. */
  body: string[];
  tech: string[];
  /** App icon, e.g. "/logos/placed.png". */
  logo: string;
  platforms: string;
  repo?: string;
  video?: { src: string; poster: string };
  /** App screenshots, shown behind a toggle in the expanded view. */
  screenshots?: string[];
  /** Short feature names that scroll past on the card. */
  features?: string[];
};

export const projects: Project[] = [
  {
    slug: "quasar",
    title: "Quasar",
    status: "building",
    summary: "",
    body: [],
    tech: ["Swift", "SwiftUI", "AppKit", "ScreenCaptureKit"],
    logo: "/logos/quasar.png",
    platforms: "macOS 15+",
    features: [
      "Scrolling capture",
      "Command center",
      "Notch Hub",
      "Clipboard history",
      "Screen recording",
      "Text snippets",
      "File Shelf",
      "Now Playing",
      "Quick Notes",
      "Download Organizer",
    ],
  },
  {
    slug: "faceunlock",
    title: "Face Unlock",
    status: "building",
    summary: "",
    body: [],
    tech: [],
    logo: "/logos/faceunlock-app.png",
    platforms: "macOS 15+",
  },
  {
    slug: "placed",
    title: "Placed",
    status: "shipped",
    summary: "Placement prep and coding contests for Somaiya students.",
    body: [
      "Placement prep for the students of one college. Sign in with a Somaiya Google account, pick a target company, then work through its most-asked DSA problems, take quizzes that adapt to how you do in each subject, and sit coding contests that run your code against hidden tests.",
      "One Flutter codebase for Windows, Linux, macOS and phones, talking to a FastAPI backend. Contest submissions are judged by a self-hosted Judge0, and the whole thing runs on a PC in the college.",
    ],
    tech: ["Flutter", "FastAPI", "Judge0", "Riverpod"],
    logo: "/logos/placed.png",
    platforms: "Windows · Linux · macOS · mobile",
    repo: "https://github.com/gxlactuss/PPIP",
  },
];

export const research = [
  {
    title: "Ensemble learning for multiclass network intrusion detection",
    authors: ["Mohit Samant"],
    status: "In progress",
    year: "2026",
    hook: "Can a team of models catch the rare attacks that a single model misses? Write-up coming soon.",
  },
];

export const friends = [
  {
    name: "arnesh",
    href: "https://arneshbanerjee.dev/",
    avatar: "https://avatars.githubusercontent.com/u/177954836?v=4",
  },
  {
    name: "xevrion",
    href: "https://xevrion.dev/",
    avatar: "https://avatars.githubusercontent.com/u/77008538?v=4",
  },
  {
    name: "yuga",
    href: "https://bys-exe.github.io/",
    avatar: "https://avatars.githubusercontent.com/u/213983518?v=4",
  },
] as const;

/**
 * Merged PR pills show one pill per org, but a repo owned by a person gets its
 * own pill with the repo's name. These override a pill's name or icon, keyed
 * by org or by "owner/repo". Without a logo it falls back to the owner's avatar.
 */
export const prPills: Record<string, { name?: string; logo?: string }> = {
  "ArneshBanerjee/FaceUnlock": { logo: "/logos/faceunlock.png" },
  "LostAion/fathom": { name: "FathomDB", logo: "/logos/fathom.png" },
  "nicklockwood/SwiftFormat": { logo: "/logos/swiftformat.png" },
  "onevcat/Kingfisher": { logo: "/logos/kingfisher.png" },
  "vorssaint/vorssaint-utils": { logo: "/logos/vorssaint-utils.png" },
  "mozilla-mobile": { logo: "/logos/firefox.png" },
};

/**
 * PRs that landed on main by the maintainer's hand, so GitHub shows them as
 * closed. They still count, keyed like prPills.
 */
export const prLandedByHand: Record<string, number> = {
  "driceroland/Search": 2,
};

export const giscus = {
  /**
   * Flip to true once the giscus app is installed on the repo. Until then the
   * widget renders "giscus is not installed on this repository" to every
   * visitor, so the page shows a placeholder instead.
   */
  enabled: true,
  repo: "gxlactuss/gxlactuss.github.io",
  repoId: "R_kgDOT4lFhw",
  category: "General",
  categoryId: "DIC_kwDOT4lFh84DDuV6",
  /** All entries land in one discussion thread with this title. */
  term: "Guestbook",
} as const;
