/**
 * CONTENT: details used on every page.
 * Everything marked "placeholder" needs a real value.
 */
export const site = {
  name: "joeychxn",
  owner: "Joey Chan",
  /** The home page's title: the browser tab, and the blue link in search results. */
  title: "Joey Chan · Product, design & engineering",
  /** Current job, told to search engines alongside the name. */
  jobTitle: "Chief Product Officer",
  employer: { name: "deepidv", url: "https://deepidv.com" },
  year: 2026,
  /** The live address, without a trailing slash. Used by the sitemap, robots.txt and llms.txt. */
  url: "https://www.joeychxn.com",
  /** Shown in search results. */
  description:
    "Joey Chan is Chief Product Officer at deepidv, leading product development, design and engineering.",
  email: "joey_chan1388@outlook.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/joeychandev" },
    { label: "GitHub", href: "https://github.com/JoeyChxn" },
    { label: "X", href: "https://x.com/JoeyChan59752" },
    { label: "Instagram", href: "https://www.instagram.com/joeychan1388" },
  ],
  /** Pages listed in the menu and the footer. */
  nav: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
  ],
  /** Background music, played from the pill in the bottom-right corner. */
  music: {
    /** Path under /public. */
    src: "/audio/iffy_iffy.mp3",
    /** Shown next to the record while it plays. */
    title: "iffy iffy",
  },
  /** The download link in the footer. `href` is a path under /public. */
  resume: {
    href: "/documents/Joey_Chan_Resume.pdf",
    label: "Download resume",
  },
  footer: {
    title: "Let’s build something.",
    lede: "Have an idea or a project in mind? I’d be glad to hear about it.",
    button: "Start a conversation",
  },
};
