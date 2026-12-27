export type Project = {
  id: string;
  name: string;
  kind: string;
  text: string;
  role: string;
  stack: string;
  url?: string;
  /** Leave out until there is a screenshot; a labelled placeholder shows instead. */
  image?: { src: string; alt: string; width: number; height: number };
  /** SVG path for the small list icon, drawn on a 64 x 64 grid. */
  icon: string;
};

export const projects: Project[] = [
  {
    id: "iknowball",
    name: "iKnowBall",
    kind: "Web app",
    text: "A football quiz with a daily round, 60-second duels and mini-leagues that follow each matchweek. Answers are checked on the server.",
    role: "Designed and built solo",
    stack: "Next.js, TypeScript, Supabase, PostgreSQL",
    url: "https://playiknowball.com",
    image: { src: "/projects/iknowball.jpg", alt: "The iKnowBall daily quiz page", width: 1512, height: 767 },
    icon: "M32 6a26 26 0 1 0 .1 0M32 21l11 8-4 13H25l-4-13zM32 21V7M43 29l13-5M39 42l8 11M25 42l-8 11M21 29L8 24",
  },
  {
    id: "ecampusmart",
    name: "eCampusMart",
    kind: "Mobile app",
    text: "A marketplace app for students. Buyers and sellers chat, make price offers, pay through Paystack and withdraw from an in-app wallet.",
    role: "Lead mobile engineer",
    stack: "React Native, Expo, TypeScript, TanStack Query, Socket.IO",
    icon: "M12 22h40l4 35H8zM22 29v-9a10 10 0 0 1 20 0v9M23 41q9 9 18 0",
  },
  {
    id: "confam-odds",
    name: "Confam Odds",
    kind: "Web app",
    text: "Paste a SportyBet or 1xBet booking code to see the real chance it wins, then get a better code back. Built for one-thumb use on slow connections.",
    role: "Frontend engineer, in a team of two",
    stack: "Next.js, TypeScript, Tailwind CSS, Zod, Vitest",
    url: "https://confamodds.com",
    image: { src: "/projects/confam-odds.jpg", alt: "The Confam Odds page for checking a booking code, at phone width", width: 1000, height: 1050 },
    icon: "M14 7h36v50l-6-5-6 5-6-5-6 5-6-5-6 5zM23 20h18M23 30h18M23 40h10",
  },
  {
    id: "wordwise",
    name: "WordWise",
    kind: "Mobile app",
    text: "A vocabulary app with daily words, quizzes and streaks. A shared cache keeps it working when the dictionary service is down.",
    role: "Developer",
    stack: "React Native, Expo, Firebase",
    url: "https://github.com/PCollinx/Vocab",
    icon: "M32 16q-10-8-25-6v40q15-2 25 6 10-8 25-6V10q-15-2-25 6zM32 16v40M14 21q6-1 11 2M14 31q6-1 11 2M39 23q5-3 11-2M39 33q5-3 11-2",
  },
  {
    id: "nexushost",
    name: "NexusHost",
    kind: "Website",
    text: "A responsive website for a web hosting platform.",
    role: "Frontend developer",
    stack: "Next.js, Tailwind CSS, Radix UI, Framer Motion",
    url: "https://nexus-host.vercel.app",
    image: { src: "/projects/nexushost.jpg", alt: "The NexusHost home page", width: 1244, height: 700 },
    icon: "M9 9h46v14H9zM9 25h46v14H9zM9 41h46v14H9zM17 16h1M17 32h1M17 48h1M27 16h20M27 32h20M27 48h20",
  },
  {
    id: "fitness-tracker",
    name: "Fitness Tracker",
    kind: "Web app",
    text: "Workout plans, progress tracking and music playlists in one web app.",
    role: "Developer",
    stack: "React, Next.js, Prisma, Chart.js",
    url: "https://fitness-jet-five.vercel.app",
    image: { src: "/fitness.png", alt: "The Fitness Tracker workouts screen on a phone", width: 416, height: 863 },
    icon: "M20 32h24M12 18h8v28h-8zM44 18h8v28h-8zM5 25h7v14H5zM52 25h7v14h-7z",
  },
  {
    id: "food-vision",
    name: "Food Vision",
    kind: "Web app",
    text: "Identifies Nigerian dishes from a photo and shows nutritional information and the history of the dish.",
    role: "Developer",
    stack: "Python, Next.js",
    url: "https://food-vision-75y4.vercel.app",
    image: { src: "/foodvision.png", alt: "The Food Vision home page", width: 2818, height: 1620 },
    icon: "M6 32h52q-2 22-18 24H24Q8 54 6 32zM22 24q-5-5 0-10t0-9M34 24q-5-5 0-10t0-9M46 24q-5-5 0-10t0-9",
  },
  {
    id: "new-tab",
    name: "Always Open in New Tab",
    kind: "Extension",
    text: "A Chrome extension that opens every link in a new background tab, so you stay on the page you’re reading.",
    role: "Developer",
    stack: "JavaScript",
    url: "https://chromewebstore.google.com/detail/hcadhlfblcgfmdajgffngegaagegdcla",
    image: { src: "/projects/new-tab.jpg", alt: "The extension’s popup in Chrome, with a button to turn it on", width: 1300, height: 731 },
    icon: "M34 12H10v42h42V30M42 8h14v14M56 8L30 34",
  },
];

/** A month as a point on the timeline, so July 2026 is 2026.5. */
const month = (year: number, number: number) => year + (number - 1) / 12;

/** `from` and `to` draw the bars, `dates` is the text. Leave out `to` for a current job. */
export const timeline: {
  place: string;
  role: string;
  dates: string;
  from: number;
  to?: number;
  text?: string;
}[] = [
  {
    place: "eCampusMart",
    role: "Lead Mobile Engineer",
    dates: "July 2026 to present",
    from: month(2026, 7),
    text: "Architecture, payments, wallet, live chat, and iOS and Android builds, now in beta testing.",
  },
  {
    place: "Confam Odds",
    role: "Frontend Engineer",
    dates: "August 2026 to present",
    from: month(2026, 8),
    text: "The whole frontend of a two-person product for Nigerian sports bettors.",
  },
  {
    place: "Sericode",
    role: "Frontend Developer",
    dates: "August 2024 to May 2026",
    from: month(2024, 8),
    to: month(2026, 6),
    text: "MokoHost hosting platform and Bunex, a crypto trading platform.",
  },
  {
    place: "Federal University Otuoke",
    role: "B.Eng. Petroleum and Gas Engineering",
    dates: "October 2018 to November 2024",
    from: month(2018, 10),
    to: month(2024, 12),
  },
];

export const skills = [
  { kind: "Mobile", list: "React Native, Expo, EAS Build, TestFlight, Reanimated" },
  { kind: "Web", list: "React, Next.js, TypeScript, Tailwind CSS, Angular" },
  {
    kind: "Data and services",
    list: "TanStack Query, Zod, Socket.IO, Supabase, PostgreSQL, Firebase, Clerk, Paystack",
  },
  { kind: "Quality and tools", list: "Vitest, Sentry, PostHog, Git, Figma, Postman, Vercel" },
];

export const email = "paulcollins484@gmail.com";

export const socials = [
  { name: "GitHub", url: "https://github.com/PCollinx" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/collins-paul-60006b19b/" },
  { name: "X", url: "https://x.com/twiceatwt" },
];

export const sheets = [
  { href: "/", label: "Hello" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
