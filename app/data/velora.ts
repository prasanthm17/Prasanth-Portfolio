/**
 * Velora Bank — mobile banking concept.
 *
 * Content is transcribed from the supplied case study export. Nothing is
 * invented: the source explicitly states that no research, testing or metrics
 * were provided, and that caveat is carried through to the page.
 */

export type Screen = {
  slug: string;
  title: string;
  note: string;
  width: number;
  height: number;
};

export type ScreenGroup = {
  id: string;
  title: string;
  description: string;
  screens: Screen[];
};

export const veloraProject = {
  slug: "velora-bank",
  name: "Velora Bank",
  title: "Money, made more human.",
  subtitle:
    "A thoughtful banking experience for the everyday things that matter: sending money, keeping an eye on spending, and feeling in control of your cards.",
  eyebrow: "Case study · Mobile banking concept",
  summary:
    "A concept for bringing essential mobile banking tasks together in a calm, approachable interface.",
  badge: "One connected experience · Pay · Manage · Understand",
  meta: [
    { label: "Project", value: "Velora Bank" },
    { label: "Discipline", value: "UX / UI design" },
    { label: "Platform", value: "Mobile banking" },
    { label: "Scope", value: "End-to-end concept" }
  ],
  glance: [
    { label: "Designed for", value: "Everyday money moments" },
    { label: "Experience focus", value: "Clarity & confidence" },
    { label: "Visual direction", value: "Bright, calm, focused" }
  ]
};

export type CaseStep = { number: string; title: string; text: string };

export type CaseSection = {
  id: string;
  number: string;
  title: string;
  lede: string;
  body: string[];
  bullets?: string[];
  steps?: CaseStep[];
  note?: string;
};

export const veloraSections: CaseSection[] = [
  {
    id: "overview",
    number: "00",
    title: "Overview",
    lede: veloraProject.summary,
    body: []
  },
  {
    id: "challenge",
    number: "01",
    title: "The design challenge",
    lede: "How might we make everyday banking feel clear, capable, and secure on a small screen?",
    body: [
      "Banking apps hold a lot of responsibility in a very small space. A transfer needs to feel straightforward. A card should be easy to manage. And useful information should be easy to find without making the interface feel busy.",
      "This concept explores a single mobile experience that connects those jobs — from sign-in and security to payments, card controls, and spending insights — with a consistent visual language."
    ],
    bullets: [
      "Make next steps easy to spot",
      "Keep security visible and reassuring",
      "Make money activity easier to scan",
      "Give people practical card controls"
    ]
  },
  {
    id: "approach",
    number: "02",
    title: "Design approach",
    lede: "A useful rhythm for everyday money.",
    body: [
      "The screens are organized around familiar jobs, with an emphasis on a clear path through each task and a shared set of patterns across the app."
    ],
    steps: [
      {
        number: "01",
        title: "Start with the task",
        text: "Bring common actions — send, pay, and manage cards — into focused destinations instead of asking people to hunt through a long menu."
      },
      {
        number: "02",
        title: "Reveal detail in context",
        text: "Keep a transfer moving in a sensible sequence: choose a recipient, enter an amount, review the details, then confirm."
      },
      {
        number: "03",
        title: "Make control feel close",
        text: "Pair useful account information with direct card and security controls, so reassurance is supported by clear actions."
      }
    ],
    note: "These are design principles inferred from the concept screens, not reported user-research findings."
  },
  {
    id: "flow",
    number: "03",
    title: "A closer look",
    lede: "A transfer with no guesswork.",
    body: [
      "Sending money is a high-attention moment. This flow gives the task a clear beginning, a deliberate review, and a distinct confirmation."
    ],
    note: "The five screens below are the original exports from the concept, shown in flow order."
  },
  {
    id: "experience",
    number: "04",
    title: "The experience",
    lede: "More than a place to check a balance.",
    body: [
      "A connected set of everyday tools brings payments, card management, and financial visibility into one coherent product direction."
    ]
  },
  {
    id: "screens",
    number: "05",
    title: "The screen library",
    lede: "One system. Many money moments.",
    body: [
      "Explore the screens by task. Select any screen to view it larger. The exports shown here are the original project screens."
    ],
    note: "Screen exports are presented as supplied. Some file names in the source exports contain spelling variations."
  },
  {
    id: "language",
    number: "06",
    title: "Interface language",
    lede: "A familiar visual language, used with intention.",
    body: [
      "The screens use a restrained core palette, high-contrast type, and recurring controls to keep different banking tasks feeling like one product."
    ],
    note: "Palette names and values are approximate visual references from the exported screens; typography samples describe the hierarchy rather than a verified font specification."
  },
  {
    id: "reflection",
    number: "07",
    title: "Reflection",
    lede: "A strong starting point. Not the finish line.",
    body: [
      "The concept brings a broad set of banking screens into a more connected story: move money, manage cards, understand activity, and protect account access. The transfer flow is a useful anchor because it makes clarity and reassurance visible across multiple steps.",
      "The next design pass should test whether the navigation and task labels match how people think, check readability with longer real-world content, and resolve edge cases before treating the flow as production-ready."
    ],
    note: "This is a visual UX/UI concept documented from the supplied screens. No user research, usability testing, shipped product, or performance metrics were provided, so none are claimed here."
  }
];

export const transferFlow: Screen[] = [
  { slug: "send-money", title: "Find a recipient", note: "Search, pick a recent contact, or start with a new beneficiary.", width: 590, height: 1044 },
  { slug: "new-beneficiary", title: "Recipient details", note: "Add a new beneficiary when the contact is not already saved.", width: 590, height: 1044 },
  { slug: "enter-amount", title: "Set the amount", note: "Enter the amount and see the available balance and fee in context.", width: 590, height: 1044 },
  { slug: "review-transfer", title: "Review before sending", note: "Check who the payment is for and what will leave the account.", width: 590, height: 1044 },
  { slug: "transfer-complete", title: "See a clear result", note: "Give completion its own moment, with a receipt available afterward.", width: 590, height: 1044 }
];

export const experienceBlocks = [
  {
    eyebrow: "Move money",
    title: "Transfers that show their workings",
    text: "Recipient details, amount, fee, and confirmation are separated into readable steps instead of crowded into one screen.",
    image: "send-money"
  },
  {
    eyebrow: "Stay in control",
    title: "Useful card controls, close at hand",
    text: "Card details sit alongside quick actions such as freeze, limit changes, PIN updates, and topping up.",
    image: "card-controls"
  },
  {
    eyebrow: "Understand activity",
    title: "A clearer view of money in motion",
    text: "Balances, income, expenses, and a time-based activity chart make the insight screen easier to scan at a glance.",
    image: "insight"
  }
];

export const screenGroups: ScreenGroup[] = [
  {
    id: "welcome-access",
    title: "Welcome & access",
    description: "First impressions, account access, and a more personal security setup.",
    screens: [
      { slug: "splash-screen", title: "Welcome", note: "Onboarding", width: 590, height: 1044 },
      { slug: "login", title: "Log in", note: "Account access", width: 590, height: 1044 },
      { slug: "sign-up", title: "Sign up", note: "Account access", width: 590, height: 1044 },
      { slug: "otp-verification", title: "OTP verification", note: "Step-up security", width: 590, height: 1044 },
      { slug: "enable-biometric", title: "Quick login", note: "Biometric setup", width: 590, height: 1044 }
    ]
  },
  {
    id: "send-pay",
    title: "Send & pay",
    description: "Recipient selection, amount entry, transfer review, and common payment tasks.",
    screens: [
      { slug: "send-money", title: "Send money", note: "Choose a recipient", width: 590, height: 1044 },
      { slug: "new-beneficiary", title: "New beneficiary", note: "Recipient details", width: 590, height: 1044 },
      { slug: "enter-amount", title: "Enter amount", note: "Transfer details", width: 590, height: 1044 },
      { slug: "review-transfer", title: "Review transfer", note: "Confirm details", width: 590, height: 1044 },
      { slug: "transfer-complete", title: "Transfer complete", note: "Receipt & next step", width: 590, height: 1044 },
      { slug: "bills", title: "Bills", note: "Pay a bill", width: 590, height: 1178 },
      { slug: "top-up", title: "Top up", note: "Add funds", width: 590, height: 1044 },
      { slug: "currency", title: "Currency", note: "Exchange", width: 590, height: 1044 }
    ]
  },
  {
    id: "cards-insight",
    title: "Cards & insight",
    description: "Manage payment cards, check activity, and build a more useful picture of spending.",
    screens: [
      { slug: "card-controls", title: "Card controls", note: "Manage your card", width: 590, height: 1044 },
      { slug: "set-limit", title: "Set a limit", note: "Card management", width: 590, height: 1044 },
      { slug: "history", title: "History", note: "Recent activity", width: 590, height: 1044 },
      { slug: "transaction-detail", title: "Transaction detail", note: "Activity context", width: 590, height: 1044 },
      { slug: "insight", title: "Quick analysis", note: "Spending overview", width: 590, height: 1044 }
    ]
  },
  {
    id: "profile-protection",
    title: "Profile & protection",
    description: "Account preferences and security options are part of the same experience.",
    screens: [
      { slug: "profile", title: "Profile", note: "Account settings", width: 590, height: 1044 },
      { slug: "security", title: "Security", note: "Protection settings", width: 590, height: 1044 },
      { slug: "biometrics", title: "Biometrics", note: "Quick access", width: 590, height: 1044 },
      { slug: "notifications", title: "Notifications", note: "Stay informed", width: 590, height: 1044 },
      { slug: "freeze-card", title: "Freeze card", note: "Card protection", width: 590, height: 1044 }
    ]
  }
];

export const palette = [
  { name: "Action blue", hex: "#315FF4", note: "Primary actions and selected navigation" },
  { name: "Surface", hex: "#FFFFFF", note: "Cards and content surfaces" },
  { name: "Soft gray", hex: "#E8EDF5", note: "Backgrounds and dividers" },
  { name: "Mint accent", hex: "#C9F5E5", note: "Quieter highlights" }
];

export const typeSamples = [
  { role: "Display", text: "Clear by design" },
  { role: "Screen title", text: "Transfer details" },
  { role: "Supporting label", text: "Available balance" }
];

export const patterns = ["Bottom navigation", "Outlined fields", "Primary action", "Summary card", "Status feedback"];

export const nextSteps = [
  { title: "Validate the information architecture", text: "Test whether people can quickly locate everyday tasks." },
  { title: "Prototype high-stakes flows", text: "Check transfer review, error recovery, and confirmation." },
  { title: "Review accessibility", text: "Verify contrast, type scaling, touch targets, and screen-reader labels." },
  { title: "Define real product rules", text: "Confirm fees, limits, statuses, and security behavior with stakeholders." }
];
